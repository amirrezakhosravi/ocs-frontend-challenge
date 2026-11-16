import Image from "next/image";

export function ConsultationBanner() {
  return (
    <section className="consultation wrap" id="consultation" aria-labelledby="consultation-title">
      <Image
        src="/assets/images/consultation-handshake.png"
        alt="دست دادن دو همکار در فضای کاری"
        width={2720}
        height={1520}
        sizes="(max-width: 700px) calc(100vw - 32px), 574px"
        unoptimized
      />
      <div className="consultation__panel">
        <h2 id="consultation-title">تجارت شما، با یک شریک مطمئن</h2>
        <p>از مشاوره تا اجرا، در کنار شما هستیم. نام و شماره همراه را بگذارید؛ کارشناس همان خدمت با شما تماس می‌گیرد.</p>
        <a href="#contact">
          <img src="/assets/icons/consultation-arrow-left.svg" alt="" width="24" height="24" />
          <span>مشاوره</span>
        </a>
      </div>
    </section>
  );
}
