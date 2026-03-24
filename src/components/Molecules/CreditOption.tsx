import { buyCreditData } from "../Utils/Interface";

interface CreditSelectOption {
    amount: number;
    price: number;
    discount: number | null;
    selected: buyCreditData;
    setSelected: (selected: { selectedAmount: number; selectedPrice: number; }) => void;
}
export default function CreditOption({ amount, price, discount, selected, setSelected }: CreditSelectOption) {
    const handleClick = () => {
      setSelected({ selectedAmount: amount, selectedPrice: price });
    };
  
    return (
      <div
        onClick={handleClick}
        className={`${selected.selectedAmount === amount ? 'bg-[#10B981] text-white' : 'bg-third'} text-textColor w-full flex items-center hover:shadow-gray-500 rounded-md shadow-sm p-4 justify-between cursor-pointer`}
      >
        <div className="">
          <p className="font-semibold text-xl">{amount} Credit</p>
          <p>{price} SOL/comment</p>
        </div>
        <div className="flex items-center gap-4">
          <p className="font-semibold text-lg">{price} SOL</p>
          {discount && (
            <div className="px-2 py-1 bg-[#F1EDFD] rounded-md">
              <p className="text-[#23862d]">{discount}% cheaper</p>
            </div>
          )}
        </div>
      </div>
    );
  }