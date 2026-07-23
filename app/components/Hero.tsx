export default function Hero() {
  return (
    <section
      className="
        min-h-screen
        flex
        items-center
        justify-center
        bg-[#F7F5F2]
      "
    >
      <div className="text-center">

        <h1
          className="
            text-[150px]
            font-extralight
            tracking-[0.52em]
            text-[#111111]
          "
        >
          TINTI
        </h1>

        <p
          className="
            mt-10
            uppercase
            tracking-[0.45em]
            text-[18px]
            text-[#777777]
          "
        >
          Architecture Intérieure
        </p>

        <p
          className="
            mt-20
            text-[32px]
            leading-relaxed
            font-extralight
            text-[#222222]
          "
        >
          Concevoir des espaces élégants,
          <br />
          fonctionnels et intemporels.
        </p>

        <button
          className="
            mt-20
            border
            border-[#111111]
            px-16
            py-5
            uppercase
            tracking-[0.35em]
            text-[13px]
            transition-all
            duration-500
            hover:bg-[#111111]
            hover:text-white
          "
        >
          Découvrir les projets
        </button>

      </div>
    </section>
  );
}