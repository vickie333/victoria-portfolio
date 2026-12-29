import { useTranslation } from "../../context/LanguajeContext";

const COMPANY = {
	legalName: "MARIA VICTORIA PEREZ CONTRERA LTDA",
	cnpj: "66.307.722/0001-00",
	address: "Av. Brigadeiro Luis Antonio, 2367, Sala 911, São Paulo, SP, 01402-000, Brasil",
};

const Company: React.FC = () => {
	const { t } = useTranslation();
	return (
		<section className="border-b border-neutral-900 pb-20 text-center text-slate-900">
			<h2 className="my-10 text-4xl">{t("company.title")}</h2>
			<p className="mx-auto my-4 max-w-xl">{t("company.about")}</p>
			<p className="my-4 font-semibold">{COMPANY.legalName}</p>
			<p className="my-4">CNPJ {COMPANY.cnpj}</p>
			<p className="my-4">{COMPANY.address}</p>
		</section>
	);
};

export default Company;
