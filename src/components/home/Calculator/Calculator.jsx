
import { useState } from "react";
import {
  Calculator as CalculatorIcon,
  Ruler,
  Wallet,
  Layers,
} from "lucide-react";
import "./Calculator.scss";

const materials = [
  {
    id: "travertine",
    name: { uz: "Travertin", ru: "Травертин", en: "Travertine" },
    materialPrice: 180000,
    laborPrice: 120000,
  },
  {
    id: "granite",
    name: { uz: "Granit", ru: "Гранит", en: "Granite" },
    materialPrice: 250000,
    laborPrice: 160000,
  },
  {
    id: "tile",
    name: { uz: "Kafel", ru: "Кафель", en: "Tile" },
    materialPrice: 140000,
    laborPrice: 100000,
  },
  {
    id: "tyaga",
    name: { uz: "Tyaga", ru: "Тяга", en: "Decorative molding" },
    materialPrice: 120000,
    laborPrice: 90000,
  },
];

const translations = {
  uz: {
    eyebrow: "ONLAYN HISOB-KITOB",
    title: "Loyihangiz narxini hisoblang",
    description:
      "Kerakli ma'lumotlarni kiriting va loyihangiz uchun taxminiy narxni bilib oling.",
    material: "Material turini tanlang",
    length: "Uzunlik (metr)",
    height: "Balandlik (metr)",
    openings: "Eshik va derazalar maydoni (m²)",
    lengthPlaceholder: "Masalan: 5",
    heightPlaceholder: "Masalan: 3",
    openingsPlaceholder: "Masalan: 2",
    result: "Hisob-kitob natijasi",
    area: "Sof ishlanadigan maydon",
    materialCost: "Material narxi",
    laborCost: "Ish haqi",
    total: "Umumiy taxminiy narx",
    perMeter: "1 m² uchun",
    note: "Narxlar namunaviy. Yakuniy narx material, loyiha va obyekt holatiga qarab o'zgarishi mumkin.",
    invalid: "Maydonni hisoblash uchun uzunlik va balandlikni kiriting.",
    negative: "Eshik va derazalar maydoni umumiy maydondan katta bo'lmasligi kerak.",
    currency: "so'm",
    calculate: "Hisoblash",
  },
  ru: {
    eyebrow: "ОНЛАЙН РАСЧЁТ",
    title: "Рассчитайте стоимость проекта",
    description:
      "Введите необходимые данные и узнайте примерную стоимость вашего проекта.",
    material: "Выберите материал",
    length: "Длина (метры)",
    height: "Высота (метры)",
    openings: "Площадь дверей и окон (м²)",
    lengthPlaceholder: "Например: 5",
    heightPlaceholder: "Например: 3",
    openingsPlaceholder: "Например: 2",
    result: "Результат расчёта",
    area: "Чистая площадь",
    materialCost: "Стоимость материала",
    laborCost: "Стоимость работы",
    total: "Примерная общая стоимость",
    perMeter: "За 1 м²",
    note: "Цены примерные. Итоговая стоимость зависит от материала, проекта и состояния объекта.",
    invalid: "Введите длину и высоту для расчёта площади.",
    negative: "Площадь дверей и окон не может превышать общую площадь.",
    currency: "сум",
    calculate: "Рассчитать",
  },
  en: {
    eyebrow: "ONLINE ESTIMATE",
    title: "Calculate your project cost",
    description:
      "Enter the required details to get an estimated price for your project.",
    material: "Select material",
    length: "Length (meters)",
    height: "Height (meters)",
    openings: "Door and window area (m²)",
    lengthPlaceholder: "For example: 5",
    heightPlaceholder: "For example: 3",
    openingsPlaceholder: "For example: 2",
    result: "Calculation result",
    area: "Net working area",
    materialCost: "Material cost",
    laborCost: "Labor cost",
    total: "Estimated total price",
    perMeter: "Per 1 m²",
    note: "Prices are illustrative. The final cost may vary depending on the material, project and site conditions.",
    invalid: "Enter length and height to calculate the area.",
    negative: "Door and window area cannot exceed the total area.",
    currency: "UZS",
    calculate: "Calculate",
  },
};

function Calculator({ language = "uz" }) {
  const t = translations[language] || translations.uz;

  const [materialId, setMaterialId] = useState("travertine");
  const [length, setLength] = useState("5");
  const [height, setHeight] = useState("3");
  const [openings, setOpenings] = useState("0");
  const [calculated, setCalculated] = useState(false);
  const [error, setError] = useState("");

  const selectedMaterial = materials.find(
    (item) => item.id === materialId
  );

  const lengthValue = Number(length);
  const heightValue = Number(height);
  const openingsValue = Number(openings);

  const totalArea = lengthValue * heightValue;
  const netArea = Math.max(0, totalArea - openingsValue);

  const materialCost = netArea * selectedMaterial.materialPrice;
  const laborCost = netArea * selectedMaterial.laborPrice;
  const totalCost = materialCost + laborCost;

  const formatMoney = (amount) => {
    return `${new Intl.NumberFormat("uz-UZ").format(
      Math.round(amount)
    )} ${t.currency}`;
  };

  const handleCalculate = (event) => {
    event.preventDefault();

    if (
      !length ||
      !height ||
      !Number.isFinite(lengthValue) ||
      !Number.isFinite(heightValue) ||
      lengthValue <= 0 ||
      heightValue <= 0 ||
      !Number.isFinite(openingsValue) ||
      openingsValue < 0
    ) {
      setError(t.invalid);
      setCalculated(false);
      return;
    }

    if (openingsValue > totalArea) {
      setError(t.negative);
      setCalculated(false);
      return;
    }

    setError("");
    setCalculated(true);
  };

  return (
    <section className="calculator section" id="calculator">
      <div className="container">
        <div className="calculator__heading">
          <span className="calculator__eyebrow">
            <CalculatorIcon size={16} />
            {t.eyebrow}
          </span>

          <h2>{t.title}</h2>
          <p>{t.description}</p>
        </div>

        <div className="calculator__layout">
          <form className="calculator__form" onSubmit={handleCalculate}>
            <div className="calculator__form-heading">
              <Layers size={20} />
              <h3>{t.material}</h3>
            </div>

            <div className="calculator__materials">
              {materials.map((material) => (
                <button
                  type="button"
                  key={material.id}
                  className={`calculator__material ${
                    materialId === material.id ? "active" : ""
                  }`}
                  onClick={() => {
                    setMaterialId(material.id);
                    setCalculated(false);
                  }}
                >
                  {material.name[language] || material.name.uz}
                </button>
              ))}
            </div>

            <div className="calculator__fields">
              <label className="calculator__field">
                <span>{t.length}</span>
                <input
                  type="number"
                  min="0.1"
                  step="0.1"
                  value={length}
                  onChange={(event) => {
                    setLength(event.target.value);
                    setCalculated(false);
                  }}
                  placeholder={t.lengthPlaceholder}
                />
              </label>

              <label className="calculator__field">
                <span>{t.height}</span>
                <input
                  type="number"
                  min="0.1"
                  step="0.1"
                  value={height}
                  onChange={(event) => {
                    setHeight(event.target.value);
                    setCalculated(false);
                  }}
                  placeholder={t.heightPlaceholder}
                />
              </label>

              <label className="calculator__field calculator__field--full">
                <span>{t.openings}</span>
                <input
                  type="number"
                  min="0"
                  step="0.1"
                  value={openings}
                  onChange={(event) => {
                    setOpenings(event.target.value);
                    setCalculated(false);
                  }}
                  placeholder={t.openingsPlaceholder}
                />
              </label>
            </div>

            {error && (
              <p className="calculator__error">{error}</p>
            )}

            <button className="calculator__submit" type="submit">
              <CalculatorIcon size={18} />
              {t.calculate}
            </button>
          </form>

          <div className="calculator__result">
            <div className="calculator__result-heading">
              <div>
                <span>{t.eyebrow}</span>
                <h3>{t.result}</h3>
              </div>
              <Wallet size={25} />
            </div>

            <div className="calculator__area">
              <Ruler size={20} />
              <div>
                <span>{t.area}</span>
                <strong>
                  {calculated ? `${netArea.toFixed(2)} m²` : "—"}
                </strong>
              </div>
            </div>

            <div className="calculator__breakdown">
              <div>
                <span>{t.materialCost}</span>
                <strong>
                  {calculated ? formatMoney(materialCost) : "—"}
                </strong>
              </div>

              <div>
                <span>{t.laborCost}</span>
                <strong>
                  {calculated ? formatMoney(laborCost) : "—"}
                </strong>
              </div>
            </div>

            <div className="calculator__total">
              <span>{t.total}</span>
              <strong>
                {calculated ? formatMoney(totalCost) : "—"}
              </strong>
              <small>
                {t.perMeter}:{" "}
                {formatMoney(
                  selectedMaterial.materialPrice +
                    selectedMaterial.laborPrice
                )}
              </small>
            </div>

            <p className="calculator__note">{t.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Calculator;
