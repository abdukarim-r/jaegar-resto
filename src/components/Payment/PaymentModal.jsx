export default function PaymentModal({ onClose }) {
    return (
        <div className="fixed inset-0 bg-black/50 flex justify-end z-50">
            <div className="w-[420px] h-full bg-[#1F1D2B] p-6 flex flex-col">
                <h2 className="text-[28px] font-semibold text-white">Payment</h2>
                <p className="text-[#ABBBC2] text-sm mt-1">3 payment method available</p>
                <div className="border-b border-[#393C49] mt-6"></div>
                <h3 className="text-white font-semibold mt-6">Payment Method</h3>
                <div className="grid grid-cols-3 gap-2 mt-4">
                    <button className="h-16 border-2 border-[#EA7C69] rounded-lg text-white bg-[#2D303E]">
                        Credit Card
                    </button>
                    <button className="flex flex-col cursor-not-allowed items-center justify-center h-16 border border-[#393C49] rounded-lg text-[#ABBBC2]">
                        <img src="/icons/Paypal.svg" alt="Paypal" />
                        Paypal
                    </button>
                    <button className="flex cursor-not-allowed flex-col items-center justify-center h-16 border border-[#393C49] rounded-lg text-[#ABBBC2]">
                        <img src="/icons/wallet.svg" alt="Cash" />
                        Cash
                    </button>
                </div>
                <div className="mt-6">
                    <label className="text-sm text-white">
                        Cardholder Name
                    </label>
                    <input
                        type="text"
                        placeholder="Levi Ackerman"
                        className="mt-2 w-full h-12 bg-[#2D303E] rounded-lg px-4 outline-none border border-[#393C49] text-white"
                    />
                </div>
                <div className="mt-5">
                    <label className="text-sm text-white">Card Number</label>
                    <input
                        inputMode="numeric"
                        maxLength={19}
                        type="text"
                        placeholder="2564 1421 0897 1244"
                        className="mt-2 w-full h-12 bg-[#2D303E] rounded-lg px-4 outline-none border border-[#393C49] text-white"
                    />
                </div>
                <div className="grid grid-cols-2 gap-4 mt-5">
                    <div>
                        <label className="text-sm text-white">Expiration Date </label>
                        <input
                            type="text"
                            placeholder="02/2022"
                            className="mt-2 w-full h-12 bg-[#2D303E] rounded-lg px-4 outline-none border border-[#393C49] text-white"
                        />
                    </div>
                    <div>
                        <label className="text-sm text-white">CVV</label>
                        <input
                            type="password"
                            placeholder="..."
                            className="mt-2 w-full h-12 bg-[#2D303E] rounded-lg px-4 outline-none border border-[#393C49] text-white"
                        />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-5">
                    <div>
                        <label className="text-sm text-white"> Order Type</label>
                        <select className="mt-2 w-full h-12 bg-[#2D303E] rounded-lg px-4 outline-none border border-[#393C49] text-white">
                            <option>Dine In</option>
                            <option>To Go</option>
                            <option>Delivery</option>
                        </select>
                    </div>
                    <div>
                        <label className="text-sm text-white">
                            Table No.
                        </label>
                        <input
                            type="text"
                            placeholder="140"
                            className="mt-2 w-full h-12 bg-[#2D303E] rounded-lg px-4 outline-none border border-[#393C49] text-white"
                        />
                    </div>
                </div>
                <div className="mt-auto grid grid-cols-2 gap-4 pt-8">
                    <button
                        onClick={onClose}
                        className="h-12 rounded-lg border border-[#EA7C69] text-[#EA7C69] cursor-pointer">
                        Cancel
                    </button>
                    <button onClick={() => { alert("Payment successful"); window.location.reload();}} className="h-12 rounded-lg bg-[#EA7C69] text-white cursor-pointer shadow-[0_8px_24px_0_#EA7C694D]">
                        Confirm Payment
                    </button>
                </div>
            </div>
        </div>
    );
}