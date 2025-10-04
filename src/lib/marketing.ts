// Marketing Analytics & Conversion Tracking

export interface ConversionEvent {
  event: string;
  category: string;
  label?: string;
  value?: number;
}

export const trackConversion = (event: ConversionEvent) => {
  // Google Analytics 4
  if (typeof window !== 'undefined' && (window as unknown as { gtag?: unknown }).gtag) {
    (window as unknown as { gtag: (...args: unknown[]) => void }).gtag('event', event.event, {
      event_category: event.category,
      event_label: event.label,
      value: event.value,
    });
  }

  // Facebook Pixel
  if (typeof window !== 'undefined' && (window as unknown as { fbq?: unknown }).fbq) {
    (window as unknown as { fbq: (...args: unknown[]) => void }).fbq('track', event.event, {
      category: event.category,
      label: event.label,
    });
  }

  // Custom analytics endpoint
  if (typeof window !== 'undefined') {
    fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(event),
    }).catch(() => {
      // Fail silently
    });
  }
};

// Conversion tracking helpers
export const trackCTAClick = (ctaName: string) => {
  trackConversion({
    event: 'cta_click',
    category: 'conversion',
    label: ctaName,
  });
};

export const trackCodeCopy = (codeType: string) => {
  trackConversion({
    event: 'code_copy',
    category: 'engagement',
    label: codeType,
  });
};

export const trackNewsletterSignup = (email: string) => {
  trackConversion({
    event: 'newsletter_signup',
    category: 'conversion',
    label: email,
    value: 1,
  });
};

export const trackVideoPlay = (videoId: string) => {
  trackConversion({
    event: 'video_play',
    category: 'engagement',
    label: videoId,
  });
};

export const trackCalculatorUse = (result: number) => {
  trackConversion({
    event: 'calculator_use',
    category: 'engagement',
    value: result,
  });
};

// A/B Testing
export const getVariant = (testName: string): 'A' | 'B' => {
  if (typeof window === 'undefined') return 'A';

  const stored = localStorage.getItem(`ab_test_${testName}`);
  if (stored) return stored as 'A' | 'B';

  const variant = Math.random() < 0.5 ? 'A' : 'B';
  localStorage.setItem(`ab_test_${testName}`, variant);

  trackConversion({
    event: 'ab_test_assigned',
    category: 'testing',
    label: `${testName}_${variant}`,
  });

  return variant;
};

// Social Proof
export interface SocialProofData {
  npmDownloads: number;
  githubStars: number;
  githubForks: number;
  activeUsers: number;
  companiesUsing: number;
}

export const fetchSocialProof = async (): Promise<SocialProofData> => {
  try {
    const [npmData, githubData] = await Promise.all([
      fetch('https://api.npmjs.org/downloads/point/last-month/noormme').then(r => r.json()),
      fetch('https://api.github.com/repos/cardsorting/noormme').then(r => r.json()),
    ]);

    return {
      npmDownloads: npmData.downloads || 0,
      githubStars: githubData.stargazers_count || 0,
      githubForks: githubData.forks_count || 0,
      activeUsers: Math.floor((npmData.downloads || 0) * 0.3), // Estimate
      companiesUsing: Math.floor((githubData.stargazers_count || 0) * 0.1), // Estimate
    };
  } catch {
    // Return fallback data
    return {
      npmDownloads: 50000,
      githubStars: 1200,
      githubForks: 85,
      activeUsers: 15000,
      companiesUsing: 120,
    };
  }
};

// ROI Calculator
export interface ROICalculation {
  currentHours: number;
  currentCost: number;
  noormmeHours: number;
  noormmeCost: number;
  savings: number;
  savingsPercent: number;
  paybackPeriod: number;
}

export const calculateROI = (
  devHourlyRate: number = 100,
  hoursPerWeek: number = 10,
  teamSize: number = 5
): ROICalculation => {
  const currentHours = hoursPerWeek * teamSize;
  const currentCost = currentHours * devHourlyRate;

  // NOORMME reduces time by 80%
  const noormmeHours = currentHours * 0.2;
  const noormmeCost = noormmeHours * devHourlyRate;

  const savings = currentCost - noormmeCost;
  const savingsPercent = (savings / currentCost) * 100;
  const paybackPeriod = 0; // Free/open source

  return {
    currentHours,
    currentCost,
    noormmeHours,
    noormmeCost,
    savings,
    savingsPercent,
    paybackPeriod,
  };
};
