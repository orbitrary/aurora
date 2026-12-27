<?php

declare(strict_types=1);

namespace Grav\Theme;

use Grav\Common\Grav;
use Grav\Theme\Aurora\ArtworkText;

require_once __DIR__ . '/src/ArtworkIndex.php';
require_once __DIR__ . '/src/ArtworkText.php';
require_once __DIR__ . '/src/Artwork.php';
require_once __DIR__ . '/src/ArtworkPicker.php';
require_once __DIR__ . '/src/Brand.php';
require_once __DIR__ . '/src/DocEditions.php';
require_once __DIR__ . '/src/DocSearch.php';
require_once __DIR__ . '/src/DocEvents.php';
require_once __DIR__ . '/src/ColorShortcode.php';
require_once __DIR__ . '/src/FontCatalog.php';
require_once __DIR__ . '/src/TablerIcons.php';
require_once __DIR__ . '/src/Editor.php';
require_once __DIR__ . '/src/Navigation.php';
require_once __DIR__ . '/src/ServiceStatus.php';
require_once __DIR__ . '/src/Projects.php';
require_once __DIR__ . '/src/Decisions.php';
require_once __DIR__ . '/src/Outline.php';
require_once __DIR__ . '/src/LineDiff.php';
require_once __DIR__ . '/src/Publishing.php';
require_once __DIR__ . '/src/Documentation.php';
require_once __DIR__ . '/src/InlineSvg.php';
require_once __DIR__ . '/src/Motion.php';
require_once __DIR__ . '/src/Presentation.php';
require_once __DIR__ . '/src/Aurora.php';

// Admin can load a theme's blueprint before the theme object exists.
ArtworkText::registerEditor(Grav::instance());
Aurora::registerArtworkOptions();
