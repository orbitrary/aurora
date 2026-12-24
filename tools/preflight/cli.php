<?php

declare(strict_types=1);

// Composer also loads Grav's constants. Avoid importing the website's .env into this command.
define('GRAV_CLI', true);
define('GRAV_REQUEST_TIME', microtime(true));
define('GRAV_DOTENV_DISABLE', true);
