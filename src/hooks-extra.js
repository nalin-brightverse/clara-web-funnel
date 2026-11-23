  // Extra hook variants (?hook=<key>); default and original hooks above are unchanged.
  HOOKS.younger = {
    kicker: "Your glow-up, tracked",
    h: 'Look 5 years younger in <span class="accent">' + (parseInt((window.CLARA_CONFIG || {}).youngerHookDays, 10) || 30) + " days.</span>",
    p: "Your personalised glow routine, tracked by AI skin scans. Results vary. Cosmetic guidance, not medical advice."
  };
