const IceCreamCard = ({ image, title, tags = [], description, toppings = [], price, delivery }) => {
  return (
    <div className="w-72 bg-white rounded-3xl shadow-xl overflow-hidden">

      {/* IMAGE */}
      <div className="h-56 w-full bg-yellow-300 flex items-center justify-center">
        <img
          src={image}
          alt={title}
          className="h-44 object-contain"
        />
      </div>

      {/* CONTENT */}
      <div className="px-6 py-5">

        <h2 className="text-xl font-bold text-gray-900">{title}</h2>

        {/* Tags */}
        <div className="flex gap-3 text-sm text-gray-600 mt-2 flex-wrap">
          {tags.map((tag, index) => (
            <span key={index}>{tag}</span>
          ))}
        </div>

        {/* Description */}
        <p className="text-gray-500 text-sm mt-3">
          {description}
        </p>

        {/* Toppings */}
        <p className="mt-3 text-gray-600 text-sm">Toppings</p>

        <div className="flex gap-2 mt-1 flex-wrap">
          {toppings.map((tp, index) => (
            <span
              key={index}
              className="px-3 py-1 rounded-xl bg-gray-100 text-xs"
            >
              {tp}
            </span>
          ))}
        </div>

        {/* Price + Button */}
        <div className="mt-5 flex items-center justify-between">

          <div>
            <p className="text-xl font-bold text-yellow-600">${price}.00</p>
            <p className="text-xs text-gray-500">+ ${delivery} delivery</p>
          </div>

          <button className="bg-yellow-400 hover:bg-yellow-500 transition-all px-4 py-2 rounded-full font-medium shadow-md">
            Add to cart
          </button>

        </div>

      </div>
    </div>
  );
};

export default IceCreamCard;