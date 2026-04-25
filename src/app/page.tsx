import Image from "next/image";

export default function Home() {
  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold text-center mb-6">
        Explore Cars 🚗
      </h1>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">

        {/* Car 1 */}
        <div className="bg-white p-4 rounded shadow text-center">
          <Image
            src="/car1.jpg"
            alt="Car 1"
            width={300}
            height={200}
            className="mx-auto rounded"
          />
          <h2 className="mt-2 font-semibold">BMW</h2>
        </div>

        {/* Car 2 */}
        <div className="bg-white p-4 rounded shadow text-center">
          <Image
            src="/car2.jpg"
            alt="Car 2"
            width={300}
            height={200}
            className="mx-auto rounded"
          />
          <h2 className="mt-2 font-semibold">Audi</h2>
        </div>

        {/* Car 3 */}
        <div className="bg-white p-4 rounded shadow text-center">
          <Image
            src="/car3.jpg"
            alt="Car 3"
            width={300}
            height={200}
            className="mx-auto rounded"
          />
          <h2 className="mt-2 font-semibold">Mercedes</h2>
        </div>

      </div>

    </div>
  );
}