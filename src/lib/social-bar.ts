let reloadRequested = false;

/** Multiple global ad providers can revoke together; request only one navigation. */
export function requestAdvertisingReload(reload = () => window.location.reload()) {
  if (reloadRequested) return;
  reloadRequested = true;
  reload();
}

/** A global provider has no teardown API: reload after revocation to stop its timers and injected UI. */
export function mountSocialBar({
  isGranted,
  subscribe,
  insert,
  reload,
}: {
  isGranted: () => boolean;
  subscribe: (sync: () => void) => () => void;
  insert: () => () => void;
  reload: () => void;
}) {
  let remove: (() => void) | undefined;
  let revoked = false;
  const sync = () => {
    if (revoked) return;
    if (isGranted()) {
      remove ??= insert();
    } else if (remove) {
      remove();
      remove = undefined;
      revoked = true;
      reload();
    }
  };
  const unsubscribe = subscribe(sync);
  sync();
  return () => {
    unsubscribe();
    remove?.();
  };
}