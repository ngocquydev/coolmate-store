export const VALIDATION_RULES = {
  username: {
    minLength: 3,
    maxLength: 50,
    pattern: /^[a-zA-Z0-9_.-]{3,50}$/,
  },
  password: {
    minLength: 8,
    maxLength: 100,
    pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,100}$/,
  },
  fullName: {
    minLength: 2,
    maxLength: 150,
  },
  phone: {
    pattern: /^(0|\+84)[35789]\d{8}$/,
    loosePattern: /^(0|\+84)\d{9,10}$/,
  },
  email: {
    maxLength: 255,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
  birthday: {
    minYear: 1900,
    pattern: /^\d{4}-\d{2}-\d{2}$/,
  },
  otp: {
    length: 6,
    ttlSeconds: 60,
    pattern: /^\d{6}$/,
  },
  height: {
    min: 100,
    max: 250,
  },
  weight: {
    min: 30,
    max: 200,
  },
} as const;

export const VALIDATION_MESSAGES = {
  username: {
    required: "Vui lòng nhập tên đăng nhập",
    min: `Tên đăng nhập phải có ít nhất ${VALIDATION_RULES.username.minLength} ký tự`,
    max: `Tên đăng nhập tối đa ${VALIDATION_RULES.username.maxLength} ký tự`,
    pattern: "Tên đăng nhập chỉ gồm chữ, số, _, ., -",
  },
  password: {
    required: "Vui lòng nhập mật khẩu",
    min: `Mật khẩu phải có ít nhất ${VALIDATION_RULES.password.minLength} ký tự`,
    pattern: "Mật khẩu phải gồm chữ hoa, chữ thường, số và ký tự đặc biệt",
    optionalPattern: `Mật khẩu mới phải từ ${VALIDATION_RULES.password.minLength} ký tự, gồm chữ hoa, chữ thường, số và ký tự đặc biệt`,
  },
  fullName: {
    min: `Họ và tên phải có ít nhất ${VALIDATION_RULES.fullName.minLength} ký tự`,
    max: `Họ và tên tối đa ${VALIDATION_RULES.fullName.maxLength} ký tự`,
  },
  phone: {
    required: "Vui lòng nhập số điện thoại",
    invalid: "Số điện thoại không hợp lệ",
  },
  email: {
    invalid: "Email không hợp lệ",
  },
  emailOrPhone: {
    required: "Vui lòng nhập Email hoặc Số điện thoại",
    invalid: "Email hoặc Số điện thoại không hợp lệ",
  },
  agreed: {
    required: "Vui lòng đồng ý với chính sách bảo mật",
  },
  birthday: {
    invalid: "Ngày sinh không hợp lệ",
    pastYear:
      "Ngày sinh phải là ngày trong quá khứ (từ năm 1900 và nhỏ hơn năm hiện tại)",
  },
  otp: {
    invalid: "Vui lòng nhập đủ 6 chữ số",
    mismatch: "Mã xác nhận không chính xác",
    expired: "Mã xác nhận đã hết hạn, vui lòng gửi lại mã mới",
  },
  confirmPassword: {
    mismatch: "Mật khẩu xác nhận không khớp",
  },
  height: {
    range: `Chiều cao phải từ ${VALIDATION_RULES.height.min} đến ${VALIDATION_RULES.height.max} cm`,
  },
  weight: {
    range: `Cân nặng phải từ ${VALIDATION_RULES.weight.min} đến ${VALIDATION_RULES.weight.max} kg`,
  },
} as const;
