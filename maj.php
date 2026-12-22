<?php
/**
 * Met ce site à jour depuis son dépôt public, et rien d'autre.
 * Ne lit aucune donnée de visiteur, n'accepte aucun fichier, aucun réglage, aucune adresse : la source est écrite ici.
 * Le paquet est lu au fil de son arrivée, sans être gardé : l'hébergement n'a que 100 Mo.
 * Chaque appel travaille un temps limité puis rend la main ; on rappelle tant que « fini » vaut false.
 *   GET /maj.php          avance
 *   GET /maj.php?voir=1   dit seulement où l'on en est
 */
const SOURCE = 'https://codeload.github.com/ThomasJebabli/gentica-studio-pages/tar.gz/refs/heads/ovh';
const TRAVAIL = 70;   // secondes de travail par appel
const REPOS = 20;     // secondes entre deux vérifications quand le site est à jour

error_reporting(E_ALL); ini_set('display_errors', '0'); @set_time_limit(TRAVAIL + 40); ignore_user_abort(true);
header('Content-Type: application/json; charset=utf-8'); header('Cache-Control: no-store'); header('X-Robots-Tag: noindex');
$depart = microtime(true);
$racine = __DIR__;                                   // le dossier public
$coin = dirname($racine) . '/.gentica-maj';          // à côté, jamais servi
function dire(array $r, int $code = 200): never { http_response_code($code); echo json_encode($r, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES), "\n"; exit; }
function poser(string $f, string $contenu): bool { $n = $f . '.neuf'; if (@file_put_contents($n, $contenu) === strlen($contenu) && rename($n, $f)) return true; @unlink($n); return false; }

if (!is_dir($coin) && !@mkdir($coin, 0700)) dire(['erreur' => 'dossier de travail impossible à créer'], 500);
$etat = is_file("$coin/etat.json") ? json_decode((string) file_get_contents("$coin/etat.json"), true) : null;
if (!is_array($etat)) $etat = [];                    // version, marque, empreintes, et « cours » pendant une mise à jour
$garder = function () use (&$etat, $coin) { poser("$coin/etat.json", (string) json_encode($etat)); };
if (isset($_GET['voir'])) dire(['version' => $etat['version'] ?? null, 'fichiers' => count($etat['empreintes'] ?? []), 'en_cours' => count($etat['cours']['vus'] ?? []), 'le' => $etat['le'] ?? null, 'php' => PHP_VERSION]);

$verrou = fopen("$coin/verrou", 'c');
if (!$verrou || !flock($verrou, LOCK_EX | LOCK_NB)) dire(['fini' => false, 'attente' => 'une mise à jour tourne déjà']);
$depose = "$coin-paquet.tar.gz";                     // un paquet posé à la main passe avant le dépôt
if (!is_file($depose) && !isset($etat['cours']) && time() - ($etat['vu'] ?? 0) < REPOS) dire(['fini' => true, 'version' => $etat['version'] ?? null, 'note' => 'vérifié à l’instant']);

/** Lit un tar qui arrive par morceaux et pose les fichiers au fur et à mesure. */
final class Lecteur {
  private string $tampon = ''; private $detend; private ?string $long = null; private ?array $entree = null;
  public ?string $version = null, $faute = null; public bool $complet = false, $pause = false; public array $vus = []; public int $ecrits = 0;
  public function __construct(private string $racine, private array $connus, private float $fin) { $this->detend = inflate_init(ZLIB_ENCODING_GZIP); }
  /** Rend false quand il faut s'arrêter : faute, fin du temps ou paquet entier. */
  public function recevoir(string $morceau): bool {
    $clair = @inflate_add($this->detend, $morceau);
    if ($clair === false) return $this->fauter('paquet abîmé');
    $this->tampon .= $clair; $ou = 0; $n = strlen($this->tampon);
    while (!$this->complet) {
      if ($this->entree === null) {
        if ($n - $ou < 512) break;
        $t = substr($this->tampon, $ou, 512); $ou += 512;
        if (trim($t, "\0") === '') { $this->complet = true; break; }
        $somme = 0; for ($i = 0; $i < 512; $i++) $somme += ($i >= 148 && $i < 156) ? 32 : ord($t[$i]);
        $dit = trim(substr($t, 148, 8), "\0 "); $long = trim(substr($t, 124, 12), "\0 ");
        if (!ctype_digit($dit) || !ctype_digit($long) || $somme !== octdec($dit)) return $this->fauter('paquet abîmé');
        $nom = rtrim(substr($t, 0, 100), "\0"); $avant = substr($t, 257, 5) === 'ustar' ? rtrim(substr($t, 345, 155), "\0") : '';
        $this->entree = [$avant === '' ? $nom : "$avant/$nom", (int) octdec($long), $t[156]];
      }
      [$nom, $taille, $type] = $this->entree; $plein = $taille + (512 - $taille % 512) % 512;
      if ($n - $ou < $plein) break;
      $contenu = substr($this->tampon, $ou, $taille); $ou += $plein; $this->entree = null;
      if ($type === 'g') { if (preg_match('/ comment=([0-9a-f]{40})/', $contenu, $m)) $this->version = $m[1]; continue; }
      if ($type === 'x') { if (preg_match('/\d+ path=([^\n]+)\n/', $contenu, $m)) $this->long = $m[1]; continue; }
      if ($this->long !== null) { $nom = $this->long; $this->long = null; }
      if (($type === '0' || $type === "\0") && !$this->fichier(substr($nom, (int) strpos($nom, '/') + 1), $contenu)) return false;   // ni dossier, ni lien : seulement des fichiers
      if (microtime(true) > $this->fin) { $this->pause = true; return false; }
    }
    $this->tampon = substr($this->tampon, $ou);
    return true;
  }
  private function fichier(string $chemin, string $contenu): bool {
    if ($chemin === '' || strlen($chemin) > 400 || preg_match('~(^|/)\.\.?(/|$)|\\\\|\0|^/~', $chemin) || in_array($chemin, ['README.md', '.nojekyll', 'CNAME'], true)) return true;
    $empreinte = md5($contenu); $cible = "$this->racine/$chemin";
    if (($this->connus[$chemin] ?? '') !== $empreinte || !is_file($cible) || filesize($cible) !== strlen($contenu)) {
      $d = dirname($cible);
      if (!is_dir($d) && !@mkdir($d, 0755, true) && !is_dir($d)) return $this->fauter("dossier impossible : $chemin");
      if (!poser($cible, $contenu)) return $this->fauter("écriture impossible (place épuisée ?) : $chemin");
      $this->ecrits++;
    }
    $this->vus[$chemin] = $empreinte;
    return true;
  }
  private function fauter(string $m): bool { $this->faute = $m; return false; }
}

$l = new Lecteur($racine, ($etat['cours']['vus'] ?? []) + ($etat['empreintes'] ?? []), $depart + TRAVAIL);
$marque = null; $reseau = null;
if (is_file($depose)) {
  $f = fopen($depose, 'rb'); while (!feof($f) && $l->recevoir((string) fread($f, 65536)));
  fclose($f);
} else {
  $c = curl_init(SOURCE);
  curl_setopt_array($c, [CURLOPT_FOLLOWLOCATION => false, CURLOPT_CONNECTTIMEOUT => 10, CURLOPT_TIMEOUT => TRAVAIL + 20, CURLOPT_FAILONERROR => true, CURLOPT_USERAGENT => 'maj-site',
    CURLOPT_HTTPHEADER => empty($etat['marque']) || isset($etat['cours']) ? [] : ['If-None-Match: ' . $etat['marque']],
    CURLOPT_HEADERFUNCTION => function ($c, $x) use (&$marque) { if (stripos($x, 'etag:') === 0) $marque = trim(substr($x, 5)); return strlen($x); },
    CURLOPT_WRITEFUNCTION => function ($c, $x) use ($l) { return $l->recevoir($x) ? strlen($x) : 0; }]);
  curl_exec($c); $code = (int) curl_getinfo($c, CURLINFO_HTTP_CODE); $reseau = curl_error($c);
  $etat['vu'] = time();
  if ($code === 304) { $garder(); dire(['fini' => true, 'version' => $etat['version'] ?? null, 'note' => 'déjà à jour']); }
  if ($code !== 200) { $garder(); dire(['erreur' => "le dépôt n'a pas répondu ($code) $reseau"], 502); }
}
if (!$l->complet) {                                  // temps écoulé, coupure ou faute : ce qui est posé reste, rien n'est effacé
  $etat['cours'] = ['vus' => $l->vus + ($etat['cours']['vus'] ?? [])]; $garder();
  if (is_file($depose) && !$l->pause) { @unlink($depose); $l->faute ??= 'paquet déposé incomplet'; }
  if ($l->faute) dire(['erreur' => $l->faute], 500);
  dire(['fini' => false, 'faits' => count($l->vus), 'ecrits' => $l->ecrits] + ($l->pause ? [] : ['coupure' => (string) $reseau]));
}
if (!isset($l->vus['index.html'])) { @unlink($depose); dire(['erreur' => 'paquet sans page d’accueil : rien n’est effacé'], 500); }

/* Ce que les versions d'avant avaient posé et que celle-ci n'a plus. Rien d'autre n'est touché. */
$retires = 0;
foreach (array_diff_key(($etat['empreintes'] ?? []) + ($etat['cours']['vus'] ?? []), $l->vus) as $chemin => $_) if (is_file("$racine/$chemin") && unlink("$racine/$chemin")) { $retires++; @rmdir(dirname("$racine/$chemin")); }
@unlink($depose);
$etat = ['version' => $l->version, 'marque' => $marque, 'empreintes' => $l->vus, 'vu' => time(), 'le' => date('c')]; $garder();
dire(['fini' => true, 'version' => $l->version, 'fichiers' => count($l->vus), 'ecrits' => $l->ecrits, 'retires' => $retires, 'secondes' => round(microtime(true) - $depart, 1)]);
