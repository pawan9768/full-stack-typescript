import { useCounterStore } from "../store/counterStore.ts";
const Counter = () => {
  const { count, increaseCount, decreaseCount, reset } = useCounterStore();
  return (
    <>
      <div className="min-h-[250px] flex items-center justify-center p-6">
        <div className="w-full max-w-sm bg-(--bg-secondary) border border-(--border-primary) rounded-2xl shadow-lg p-8 text-center group-hover:-translate-y-1 transition-all duration-300">
          <h2 className="text-xl font-bold text-(--text-secondary) mb-6">Counter</h2>

          <div className="flex items-center justify-center gap-6 mb-6">
            <button
              onClick={increaseCount}
              className="w-12 h-12 rounded-xl bg-blue-600 text-white text-2xl font-bold hover:bg-blue-700 active:scale-95 transition cursor-pointer"
            >
              +
            </button>

            <div className="text-4xl font-extrabold text-(--text-secondary) min-w-16">
              {count}
            </div>

            <button
              onClick={decreaseCount}
              className="w-12 h-12 rounded-xl bg-red-500 text-white text-2xl font-bold hover:bg-red-600 active:scale-95 transition cursor-pointer"
            >
              -
            </button>
          </div>

          <button
            onClick={reset}
            className="w-full py-2.5 rounded-xl bg-(--bg-primary) text-(--text-primary) font-semibold hover:bg-blue-600 transition cursor-pointer group"
          >
            Reset
          </button>
        </div>
      </div>
    </>
  );
};

export default Counter;
