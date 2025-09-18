import { Pen } from "lucide-react";

const Navbar = () => {
	return (
		<div className="py-4 sticky top-0 mx-40 border-b-[0.5px] border-slate-600 mb-4">
			<h1 className="text-3xl flex items-center italic font-bold ">
				<Pen size={"1.5rem"} color="green" /> Notepad
			</h1>
		</div>
	);
};

export default Navbar;
			