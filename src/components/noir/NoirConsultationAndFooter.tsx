import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Shield } from 'lucide-react';
import { FIRM_INFO, NAV_LINKS, PRACTICE_AREAS } from '../../data/firmData';
import { NoirBrandMark } from './NoirBrandMark';
import { GoldDustCanvas } from './GoldDustCanvas';
import { Reveal } from './motion';
import styles from './NoirConsultationAndFooter.module.css';

interface NoirConsultationAndFooterProps {
  selectedPracticeId: string;
  focusTrigger: number;
}

interface FormValues {
  fullName: string;
  phone: string;
  email: string;
  clientType: 'Doanh nghiệp' | 'Cá nhân';
  practiceId: string;
  summary: string;
  consent: boolean;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  summary?: string;
  consent?: string;
}

export function NoirConsultationAndFooter({
  selectedPracticeId,
  focusTrigger,
}: NoirConsultationAndFooterProps) {
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    phone: '',
    email: '',
    clientType: 'Doanh nghiệp',
    practiceId: selectedPracticeId || PRACTICE_AREAS[0].id,
    summary: '',
    consent: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (selectedPracticeId) {
      setValues((prev) => ({ ...prev, practiceId: selectedPracticeId }));
      setSubmittedRef(null);
    }
  }, [selectedPracticeId]);

  useEffect(() => {
    if (focusTrigger > 0) {
      const timer = window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 320);
      return () => window.clearTimeout(timer);
    }
  }, [focusTrigger]);

  const validate = (draft: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!draft.fullName.trim() || draft.fullName.trim().length < 2) {
      nextErrors.fullName = 'Vui lòng nhập họ tên hoặc tên người đại diện.';
    }

    const digits = draft.phone.replace(/\D/g, '');
    if (digits.length < 9 || digits.length > 12) {
      nextErrors.phone = 'Vui lòng nhập số điện thoại hợp lệ (9–12 chữ số).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(draft.email.trim())) {
      nextErrors.email = 'Vui lòng nhập đúng định dạng địa chỉ email.';
    }

    if (draft.summary.trim().length < 15) {
      nextErrors.summary =
        'Vui lòng mô tả tối thiểu 15 ký tự để luật sư chuẩn bị trước buổi trao đổi.';
    }

    if (!draft.consent) {
      nextErrors.consent = 'Cần xác nhận đồng ý nguyên tắc tiếp nhận và bảo mật thông tin.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setSubmittedRef(`AT-2026-${randomCode}`);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setErrors({});
    setValues((prev) => ({
      ...prev,
      fullName: '',
      phone: '',
      email: '',
      summary: '',
      consent: false,
    }));
  };

  const selectedAreaName =
    PRACTICE_AREAS.find((item) => item.id === values.practiceId)?.shortTitle ??
    PRACTICE_AREAS[0].shortTitle;

  return (
    <>
      <section id="noir-dat-lich" className={styles.consultSection}>
        <div className={styles.hallBackdrop} aria-hidden="true">
          <img
            src="/images/noir-justice-hall.jpg"
            alt=""
            width={1600}
            height={900}
            loading="lazy"
            className={styles.hallImg}
          />
          <div className={styles.hallOverlay} />
          <GoldDustCanvas className={styles.dustCanvas} count={26} />
        </div>

        <div className={`container ${styles.consultContent}`}>
          <div className={styles.layout}>
            <Reveal className={styles.infoColumn}>
              <h2 className={styles.heading}>Đặt lịch tư vấn sơ bộ cùng luật sư thành viên</h2>
              <p className={styles.lead}>
                Chia sẻ ngắn gọn tình huống pháp lý của bạn. Bộ phận điều phối sẽ kiểm tra xung đột
                lợi ích và chuyển hồ sơ trực tiếp đến luật sư phụ trách lĩnh vực liên quan trong
                vòng 24 giờ làm việc.
              </p>

              <div className={styles.contactBlocks}>
                <div className={styles.contactItem}>
                  <Phone size={18} strokeWidth={1.75} aria-hidden="true" />
                  <div>
                    <span className={styles.contactLabel}>Tổng đài &amp; Đường dây nóng</span>
                    <div className={`${styles.contactLinks} tabular`}>
                      <a href={FIRM_INFO.phoneHref}>{FIRM_INFO.phoneDisplay}</a>
                      <span className={styles.separator}>/</span>
                      <a href={FIRM_INFO.hotlineHref}>{FIRM_INFO.hotlineDisplay}</a>
                    </div>
                  </div>
                </div>

                <div className={styles.contactItem}>
                  <Mail size={18} strokeWidth={1.75} aria-hidden="true" />
                  <div>
                    <span className={styles.contactLabel}>Thư điện tử tiếp nhận hồ sơ</span>
                    <a href={`mailto:${FIRM_INFO.email}`} className={styles.contactValue}>
                      {FIRM_INFO.email}
                    </a>
                  </div>
                </div>

                <div className={styles.contactItem}>
                  <Clock size={18} strokeWidth={1.75} aria-hidden="true" />
                  <div>
                    <span className={styles.contactLabel}>Thời gian làm việc</span>
                    <p className={styles.contactValue}>{FIRM_INFO.workingHours}</p>
                  </div>
                </div>

                <div className={styles.contactItem}>
                  <MapPin size={18} strokeWidth={1.75} aria-hidden="true" />
                  <div className={styles.officeList}>
                    {FIRM_INFO.offices.map((office) => (
                      <div key={office.city}>
                        <span className={styles.contactLabel}>{office.city}</span>
                        <p className={styles.contactValue}>{office.address}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className={styles.privacyBanner}>
                <Shield size={18} strokeWidth={1.75} aria-hidden="true" />
                <p>
                  Thông tin gửi qua biểu mẫu được bảo mật tuyệt đối trong nội bộ văn phòng luật sư.
                  Vui lòng không đính kèm bản gốc tài liệu tối mật trước khi xác nhận không xung đột
                  lợi ích.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={80} className={styles.formPanel}>
              {submittedRef ? (
                <div className={styles.confirmation} role="status" aria-live="polite">
                  <CheckCircle2 size={32} strokeWidth={1.75} className={styles.confirmIcon} />
                  <h3 className={styles.confirmTitle}>Đã tiếp nhận yêu cầu tư vấn</h3>
                  <p className={styles.confirmText}>
                    Cảm ơn {values.fullName}. Yêu cầu thuộc lĩnh vực{' '}
                    <strong>{selectedAreaName}</strong> đã được ghi nhận với mã tham chiếu{' '}
                    <strong className="tabular">{submittedRef}</strong>.
                  </p>
                  <p className={styles.confirmSubtext}>
                    Luật sư phụ trách sẽ liên hệ qua số điện thoại{' '}
                    <span className="tabular">{values.phone}</span> hoặc email {values.email} trong
                    vòng 24 giờ làm việc để xác nhận lịch trao đổi.
                  </p>
                  <button type="button" className={styles.secondaryBtn} onClick={handleReset}>
                    Gửi thêm yêu cầu khác
                  </button>
                </div>
              ) : (
                <form className={styles.form} onSubmit={handleSubmit} noValidate>
                  <div className={styles.formHeader}>
                    <h3 className={styles.formTitle}>Phiếu đăng ký lịch trao đổi</h3>
                    <p className={styles.formHint}>Các mục đánh dấu * là thông tin bắt buộc.</p>
                  </div>

                  <div className={styles.fieldGroup}>
                    <span className={styles.label}>Đối tượng khách hàng</span>
                    <div
                      className={styles.segmented}
                      role="radiogroup"
                      aria-label="Đối tượng khách hàng"
                    >
                      {(['Doanh nghiệp', 'Cá nhân'] as const).map((type) => {
                        const active = values.clientType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            className={`${styles.segmentBtn} ${active ? styles.segmentActive : ''}`}
                            onClick={() => setValues((prev) => ({ ...prev, clientType: type }))}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className={styles.fieldGroup}>
                    <label htmlFor="noir-name" className={styles.label}>
                      Họ và tên / Người đại diện *
                    </label>
                    <input
                      ref={nameInputRef}
                      id="noir-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      placeholder="Nguyễn Văn Minh"
                      value={values.fullName}
                      onChange={(event) => {
                        setValues((prev) => ({ ...prev, fullName: event.target.value }));
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      aria-invalid={Boolean(errors.fullName)}
                      className={`${styles.input} ${errors.fullName ? styles.inputError : ''}`}
                    />
                    {errors.fullName && <p className={styles.errorText}>{errors.fullName}</p>}
                  </div>

                  <div className={styles.twoCol}>
                    <div className={styles.fieldGroup}>
                      <label htmlFor="noir-phone" className={styles.label}>
                        Số điện thoại *
                      </label>
                      <input
                        id="noir-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="0912 345 678"
                        value={values.phone}
                        onChange={(event) => {
                          setValues((prev) => ({ ...prev, phone: event.target.value }));
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        className={`${styles.input} tabular ${errors.phone ? styles.inputError : ''}`}
                      />
                      {errors.phone && <p className={styles.errorText}>{errors.phone}</p>}
                    </div>

                    <div className={styles.fieldGroup}>
                      <label htmlFor="noir-email" className={styles.label}>
                        Email liên hệ *
                      </label>
                      <input
                        id="noir-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="minh@congty.vn"
                        value={values.email}
                        onChange={(event) => {
                          setValues((prev) => ({ ...prev, email: event.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        aria-invalid={Boolean(errors.email)}
                        className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                      />
                      {errors.email && <p className={styles.errorText}>{errors.email}</p>}
                    </div>
                  </div>

                  <div className={styles.fieldGroup}>
                    <label htmlFor="noir-practice" className={styles.label}>
                      Lĩnh vực cần tư vấn
                    </label>
                    <select
                      id="noir-practice"
                      name="practiceId"
                      value={values.practiceId}
                      onChange={(event) =>
                        setValues((prev) => ({ ...prev, practiceId: event.target.value }))
                      }
                      className={styles.select}
                    >
                      {PRACTICE_AREAS.map((area) => (
                        <option key={area.id} value={area.id}>
                          {area.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className={styles.fieldGroup}>
                    <label htmlFor="noir-summary" className={styles.label}>
                      Tóm tắt ngắn gọn vấn đề pháp lý *
                    </label>
                    <textarea
                      id="noir-summary"
                      name="summary"
                      rows={4}
                      placeholder="Nêu bối cảnh vụ việc, thời hạn cần xử lý hoặc câu hỏi chính bạn cần luật sư đánh giá…"
                      value={values.summary}
                      onChange={(event) => {
                        setValues((prev) => ({ ...prev, summary: event.target.value }));
                        if (errors.summary) setErrors((prev) => ({ ...prev, summary: undefined }));
                      }}
                      aria-invalid={Boolean(errors.summary)}
                      className={`${styles.textarea} ${errors.summary ? styles.inputError : ''}`}
                    />
                    {errors.summary && <p className={styles.errorText}>{errors.summary}</p>}
                  </div>

                  <div className={styles.fieldGroup}>
                    <label className={styles.checkboxRow}>
                      <input
                        type="checkbox"
                        checked={values.consent}
                        onChange={(event) => {
                          setValues((prev) => ({ ...prev, consent: event.target.checked }));
                          if (errors.consent) setErrors((prev) => ({ ...prev, consent: undefined }));
                        }}
                        className={styles.checkbox}
                      />
                      <span>
                        Tôi xác nhận đồng ý để Văn phòng Luật sư An Thịnh tiếp nhận thông tin này
                        cho mục đích liên hệ tư vấn và hiểu rằng việc gửi biểu mẫu chưa làm phát
                        sinh quan hệ luật sư – khách hàng chính thức.
                      </span>
                    </label>
                    {errors.consent && <p className={styles.errorText}>{errors.consent}</p>}
                  </div>

                  <button type="submit" className={styles.submitBtn}>
                    Gửi yêu cầu đặt lịch tư vấn
                  </button>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.topGrid}>
            <div>
              <div className={styles.brandLockup}>
                <NoirBrandMark size={28} />
                <div>
                  <p className={styles.brandName}>{FIRM_INFO.fullName}</p>
                  <p className={styles.license}>{FIRM_INFO.licenseNumber}</p>
                </div>
              </div>
              <p className={styles.barNote}>{FIRM_INFO.barAssociation}.</p>
            </div>

            <div>
              <h3 className={styles.colTitle}>Điều hướng</h3>
              <ul className={styles.linkList}>
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <a href={`#noir-${item.href.slice(1)}`} className={styles.footerLink}>
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#noir-dat-lich" className={styles.footerLink}>
                    Đặt lịch tư vấn
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className={styles.colTitle}>Địa chỉ văn phòng</h3>
              <ul className={styles.footerOffices}>
                {FIRM_INFO.offices.map((office) => (
                  <li key={office.city}>
                    <span className={styles.officeCity}>{office.city}</span>
                    <p className={styles.officeAddress}>{office.address}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className={styles.bottomBar}>
            <p className={styles.disclaimer}>{FIRM_INFO.disclaimer}</p>
            <p className={styles.copyright}>
              © 2026 {FIRM_INFO.fullName}. Bảo lưu mọi quyền.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
