<?php

declare(strict_types=1);

// Match the constants set by Grav’s CLI before Composer loads the framework.
define('GRAV_CLI', true);
define('GRAV_REQUEST_TIME', microtime(true));
