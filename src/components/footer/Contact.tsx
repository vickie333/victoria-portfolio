import { motion } from "framer-motion";

import { useTranslation } from "../../context/LanguajeContext";

const Contact: React.FC = () => {
	const { t } = useTranslation();
	return (
		<div className="border-b border-neutral-900 pb-20">
			<motion.h2
				whileInView={{ opacity: 1, y: 0 }}
				initial={{ opacity: 0, y: -100 }}
				transition={{ duration: 0.5 }}
				className="my-10 text-slate-900 
      text-center text-4xl"
			>
				{t("contact.title")}
			</motion.h2>
			<div className="text-center tracking-tighter">
				<a
					className="border-b  border-neutral-900 pb-4 text-center text-blue-500 hover:text-blue-700"
					href={`mailto:${t("contact.email")}`}
				>
					{t("contact.email")}
				</a>
			</div>
		</div>
	);
};

export default Contact;
