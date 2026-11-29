import { Scale, Landmark, FileCheck2 } from 'lucide-react';
import styles from './CourtroomShowcase.module.css';

const COURTROOM_PILLARS = [
  {
    icon: Scale,
    title: 'Chiến lược chứng cứ từ tiền tố tụng',
    description:
      'Tái lập hồ sơ chứng cứ, thư từ giao dịch và đánh giá điểm yếu của đối phương trước khi nộp đơn khởi kiện nhằm tối đa hóa vị thế thương lượng.',
  },
  {
    icon: Landmark,
    title: 'Trực tiếp tranh tụng tại Tòa án và VIAC',
    description:
      'Kinh nghiệm điều trần và phản biện trực diện trong các vụ án thương mại, hợp đồng xây dựng, tranh chấp cổ đông và bất động sản giá trị lớn.',
  },
  {
    icon: FileCheck2,
    title: 'Kiểm soát khả năng thi hành án thực tế',
    description:
      'Mọi phương án tố tụng đều đi kèm đánh giá tài sản đảm bảo, biện pháp khẩn cấp tạm thời và lộ trình thu hồi quyền lợi sau phán quyết.',
  },
];

export function CourtroomShowcase() {
  return (
    <section className={styles.section} aria-labelledby="courtroom-heading">
      <div className="container">
        <div className={styles.grid}>
          <figure className={styles.visualCol}>
            <div className={styles.frame}>
              <img
                src="/images/noir-courtroom-bench.jpg"
                alt="Ánh sáng vàng chiếu qua bục luật sư và tập hồ sơ pháp lý trong không gian phiên tòa hiện đại"
                width={1280}
                height={800}
                loading="lazy"
                className={styles.image}
              />
              <div className={styles.frameGlow} aria-hidden="true" />
            </div>
            <figcaption className={styles.caption}>
              Mỗi vụ việc tranh tụng được chuẩn bị hồ sơ lập luận phản biện song song theo hai cấp
              xét xử và kịch bản hòa giải thương mại.
            </figcaption>
          </figure>

          <div className={styles.copyCol}>
            <h2 id="courtroom-heading" className={styles.title}>
              Vững vàng trước Hội đồng xét xử và Trọng tài thương mại
            </h2>
            <p className={styles.lead}>
              Khi tranh chấp không thể khép lại trên bàn đàm phán, sự chuẩn bị sắc bén về chứng cứ
              và bản lĩnh tranh tụng trực diện quyết định trực tiếp đến tài sản và uy tín của doanh
              nghiệp.
            </p>

            <ul className={styles.pillars}>
              {COURTROOM_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.title} className={styles.pillar}>
                    <div className={styles.iconBox} aria-hidden="true">
                      <Icon size={18} strokeWidth={1.6} />
                    </div>
                    <div>
                      <h3 className={styles.pillarTitle}>{item.title}</h3>
                      <p className={styles.pillarDesc}>{item.description}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
