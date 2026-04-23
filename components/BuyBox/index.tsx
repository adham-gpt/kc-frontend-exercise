// =============================================================================
//  BuyBox Widget
//  Your task: implement this component.
// =============================================================================
// TODO: define your BuyBoxProps interface here

// TODO: implement the BuyBox component

export default function BuyBox() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-12 text-center">
      <span className="text-4xl">🛒</span>
      <p className="text-lg font-semibold text-gray-700">BuyBox goes here</p>
      <p className="max-w-xs text-sm text-gray-400">
        Implement this component. The mock props being passed are shown in the
        panel below.
      </p>
    </div>
  );
}
