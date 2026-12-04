import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { useTranslation } from "@/i18n/useTranslation";
import { useWorkshopStore } from "@/store/useWorkshopStore";
import { confirm } from "@/store/useConfirmStore";
import Spinner from "@/components/Spinner/Spinner";
import type { Workshop, WorkshopForm } from "@/types/workshop";
import styles from "./EditWorkshopPage.module.css";

// The page: loads the workshops, then shows a spinner, "not found" or the form.
export default function EditWorkshopPage() {
  const { t } = useTranslation();
  const { workshopId } = useParams();
  const id = Number(workshopId);

  const workshops = useWorkshopStore((state) => state.workshops);
  const getAllWorkshops = useWorkshopStore((state) => state.getAllWorkshops);

  // After a page refresh the store is empty, so we must load the list.
  const [isLoading, setIsLoading] = useState(workshops.length === 0);

  useEffect(() => {
    if (!isLoading) return;
    getAllWorkshops().finally(() => setIsLoading(false));
  }, [isLoading, getAllWorkshops]);

  if (isLoading) {
    return <Spinner label={t.editWorkshop.loading} />;
  }

  const workshop = workshops.find((w) => w.id === id);

  if (!workshop) {
    return (
      <div className="mainPart">
        <p className={styles.notFound}>{t.editWorkshop.notFound}</p>
        <Link to="/workshops" className={styles.cancelLink}>
          {t.editWorkshop.cancel}
        </Link>
      </div>
    );
  }

  return <EditWorkshopForm workshop={workshop} />;
}

// The form: it gets a workshop that exists, so useState can start with its data.
function EditWorkshopForm({ workshop }: { workshop: Workshop }) {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const updateWorkshop = useWorkshopStore((state) => state.updateWorkshop);

  const [workshopData, setWorkshopData] = useState<WorkshopForm>({
    customerName: workshop.customerName,
    productName: workshop.productName ?? "",
    region: workshop.region,
    meters: String(workshop.meters),
  });
  const [isSaving, setIsSaving] = useState(false);

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const ok = await confirm({
      title: t.editWorkshop.title,
      message: t.editWorkshop.confirmSave,
      confirmText: t.editWorkshop.submit,
    });
    if (!ok) {
      return;
    }

    setIsSaving(true);
    const saved = await updateWorkshop(workshop.id, workshopData);
    setIsSaving(false);

    if (saved) {
      navigate("/workshops");
    }
  }

  if (isSaving) {
    return <Spinner label={t.editWorkshop.saving} />;
  }

  return (
    <>
      <header>
        <h1 className="pageTitle-EntryData">{t.editWorkshop.title}</h1>
      </header>
      <div className="mainPart">
        <form onSubmit={handleSubmit} className="formPart">
          <p className="formTitle">{t.editWorkshop.formTitle(workshop.id)}</p>

          <label>
            {t.addWorkshop.customerName}
            <input
              className="customerNameInput"
              type="text"
              value={workshopData.customerName}
              onChange={(e) =>
                setWorkshopData((p) => ({ ...p, customerName: e.target.value }))
              }
              placeholder={t.addWorkshop.customerNamePlaceholder}
            />
          </label>
          <label>
            {t.addWorkshop.productName}
            <input
              className="productNameInput"
              type="text"
              value={workshopData.productName}
              onChange={(e) =>
                setWorkshopData((p) => ({ ...p, productName: e.target.value }))
              }
              placeholder={t.addWorkshop.productNamePlaceholder}
            />
          </label>
          <label>
            {t.addWorkshop.region}
            <input
              className="regionInput"
              type="text"
              value={workshopData.region}
              onChange={(e) =>
                setWorkshopData((p) => ({ ...p, region: e.target.value }))
              }
              placeholder={t.addWorkshop.regionPlaceholder}
            />
          </label>
          <label>
            {t.addWorkshop.meters}
            <input
              className="metersInput"
              type="text"
              inputMode="decimal"
              value={workshopData.meters}
              onChange={(e) =>
                setWorkshopData((p) => ({ ...p, meters: e.target.value }))
              }
              placeholder={t.addWorkshop.metersPlaceholder}
            />
          </label>

          <div className={styles.buttons}>
            <button type="submit" className="btnSubmitForm" disabled={isSaving}>
              {t.editWorkshop.submit}
            </button>
            <Link to="/workshops" className={styles.cancelLink}>
              {t.editWorkshop.cancel}
            </Link>
          </div>
        </form>
      </div>
    </>
  );
}
