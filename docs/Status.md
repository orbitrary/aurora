# Publish a service status page

A `status.md` page lists the services you want to show. The optional Flex Objects directory stores public incident notices and their updates independently of the page. A person confirms normal operation. The theme never polls a service or closes a notice automatically.

## Enable the incident directory

Use Flex Objects with support for short directory blueprints. The integration was tested with Flex Objects 2.1.1 on Grav 2.2.48. The [directory blueprint](../blueprints/flex-objects/aurora-incidents.yaml) ships with Aurora and also works under a child theme.

1. In Flex Objects settings, add `blueprints://flex-objects/aurora-incidents.yaml` to **Directories**. Keep the existing entries. If editing `user/config/plugins/flex-objects.yaml` directly, append the path to the `directories` list.
2. Run `php bin/grav clearcache` and `php bin/plugin flex-objects doctor aurora-incidents` from the Grav root.
3. Grant the appropriate editors access to **Service incidents**. Create a notice with a matching service ID. Enter a start time, a short title, the public impact and any dated updates. Check **Publish on the status page** when the text is ready. Set the end time to move the notice into the history.

The directory uses `user-data://flex-objects/aurora-incidents.json`. Back up this data with your site. Restrict HTTP access to site data on the web server and use this directory for public information only. Keep internal diagnostics and credentials elsewhere. The theme reads only explicitly published records for the services listed on this page. The directory disables public shortcode rendering.

## Create the page

Choose **Service status** in the page editor or create `user/pages/11.status/status.md`. This example leaves the manual check blank.

~~~markdown
---
title: Service status
cache_enable: false
status:
  hours: 24
  services:
    - { id: archive, title: Observation archive }
    - { id: api, title: Data API }
---

The observatory team maintains this bulletin. All times are in UTC.
~~~

Keep each service ID unique and stable across language versions. Translate the title on each page. The same incident text appears in both languages when both pages reference the same service ID. Use distinct IDs for independent bulletins.

All timestamps use UTC in the form `YYYY-MM-DD HH:MM`. After checking all listed services, set `status.checked` to the actual check time, for example `'2026-01-03 14:30'`. The confirmation expires after `status.hours` hours, from 1 to 720, with a default of 24. Exclude the route from external full-page caches if updates must appear immediately.

## Verify the result

- Without the directory, the page reports unavailable data. Without a current check, unaffected services remain unconfirmed.
- Publish a notice for `api`. An open incident takes precedence over a fresh check. A draft or a notice for a different service stays out of the list.
- Add an update and an end time. The notice moves to the history. Invalid or future end times keep it open. Published notices need a title and a valid start time.
- Run `php tools/tests/status.php /path/to/grav` from the Aurora source checkout to check publication, ordering and expiry with synthetic records.

[Demo pages](../examples/pages/11.status/) · [Back to Aurora](../README.md)
