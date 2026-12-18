export const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());

export const isValidIndianMobile = (mobile) => {
  const cleaned = String(mobile || '').replace(/[\s-]/g, '').replace(/^\+91/, '');
  return /^[6-9]\d{9}$/.test(cleaned);
};

export const validateTouristRegistration = (form) => {
  const errors = {};
  if (!form.fullName?.trim() || form.fullName.trim().length < 3) {
    errors.fullName = 'Please enter your full name (at least 3 characters).';
  }
  if (!isValidEmail(form.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!isValidIndianMobile(form.mobile)) {
    errors.mobile = 'Enter a valid 10-digit Indian mobile number.';
  }
  if (!form.password || form.password.length < 6) {
    errors.password = 'Password must be at least 6 characters long.';
  }
  if (form.password !== form.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }
  return errors;
};

export const validateGuideRegistration = (form) => {
  const errors = {};
  if (!form.fullName?.trim() || form.fullName.trim().length < 3) {
    errors.fullName = 'Full name is required (at least 3 characters).';
  }
  if (!isValidEmail(form.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!isValidIndianMobile(form.mobile)) {
    errors.mobile = 'Enter a valid 10-digit Indian mobile number.';
  }
  const age = Number(form.age);
  if (!age || age < 18 || age > 75) {
    errors.age = 'Guides must be between 18 and 75 years old.';
  }
  if (!form.address?.trim() || form.address.trim().length < 8) {
    errors.address = 'Please enter your Ratnagiri local residential address.';
  }
  if (!form.idNumber?.trim() || form.idNumber.trim().length < 6) {
    errors.idNumber = 'Please enter a valid Government ID reference (e.g., Aadhaar/PAN/Voter ID).';
  }
  if (!form.languages?.length) {
    errors.languages = 'Select at least one language you can guide in.';
  }
  if (!form.destinations?.length) {
    errors.destinations = 'Select at least one Ratnagiri destination you cover.';
  }
  if (!form.about?.trim() || form.about.trim().length < 30) {
    errors.about = 'Write a short intro (at least 30 characters) about your local knowledge.';
  }
  if (!form.introVideo) {
    errors.introVideo = 'Upload a short introduction video for admin communication review.';
  } else if (!form.introVideo.type?.startsWith('video/')) {
    errors.introVideo = 'Please choose a valid video file.';
  } else if (form.introVideo.size > 50 * 1024 * 1024) {
    errors.introVideo = 'Introduction videos must be 50 MB or smaller.';
  }
  if (form.experienceYears === '' || Number(form.experienceYears) < 0) {
    errors.experienceYears = 'Please specify your guiding experience in years.';
  }
  const rate = Number(form.hourlyRate);
  if (!rate || rate < 150 || rate > 3000) {
    errors.hourlyRate = 'Hourly charges must be between ₹150 and ₹3,000.';
  }
  return errors;
};
