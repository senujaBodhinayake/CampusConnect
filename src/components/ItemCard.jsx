function ItemCard({ item }) {
    return (
        <div className="card bg-gradient-to-br from-blue-50 to-blue-100 shadow-lg border border-blue-200 rounded-xl overflow-hidden">
            <figure className="bg-blue-200">
                <img
                    src={item.photoURL}
                    alt={item.name}
                    className="h-48 w-full object-cover rounded-t-xl"
                />
            </figure>
            <div className="card-body px-6 py-4">
                <h2 className="card-title text-blue-800 font-semibold text-lg mb-2">{item.brand}</h2>
                <p className="text-blue-900 mb-2">{item.description}</p>
                <p className="text-xs text-blue-500 mb-4">{item.date} at {item.time}</p>
                <div className="card-actions justify-end">
                    <button className="btn bg-blue-600 hover:bg-blue-700 text-white border-none shadow-md px-5">
                        Chat
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ItemCard;
