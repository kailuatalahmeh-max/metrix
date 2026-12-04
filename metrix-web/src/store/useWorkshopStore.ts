import { create } from "zustand";
import axios from "axios";
import { toast } from "react-toastify";
import type { Workshop, WorkshopForm } from "@/types/workshop";
import { handleError } from "@/api/handleError";
import { getTranslation } from "@/store/useLanguageStore";

const urlAPI = import.meta.env.VITE_API_URL;

type WorkshopStore = {
  workshops: Workshop[];
  createWorkshop: (form: WorkshopForm) => Promise<boolean>;
  deleteWorkshop: (workshopId: number) => Promise<void>;
  getAllWorkshops: () => Promise<void>;
  updateWorkshop: (workshopId: number, form: WorkshopForm) => Promise<boolean>;
};
export const useWorkshopStore = create<WorkshopStore>((set) => ({
  workshops: [],

  createWorkshop: async (form) => {
    const metersNumber = Number(form.meters);

    if (form.meters.trim() === "" || !Number.isFinite(metersNumber)) {
      toast.error(getTranslation().messages.invalidMeters);
      return false;
    }
    try {
      const response = await axios.post(`${urlAPI}/workshop`, {
        customerName: form.customerName,
        productName: form.productName,
        region: form.region,
        meters: metersNumber,
      });
      toast.success(
        response.data.message || getTranslation().messages.workshopCreated,
      );
      return true;
    } catch (error) {
      handleError(error);
      return false;
    }
  },

  deleteWorkshop: async (workshopId: number) => {
    try {
      const response = await axios.delete(`${urlAPI}/workshop/${workshopId}`);
      toast.success(
        response.data.message || getTranslation().messages.workshopDeleted,
      );
      set((state) => ({
        workshops: state.workshops.filter(
          (workshop) => workshop.id !== workshopId,
        ),
      }));
    } catch (error) {
      handleError(error);
    }
  },
  getAllWorkshops: async () => {
    try {
      const response = await axios.get(`${urlAPI}/workshop`);
      set({ workshops: response.data });
      console.log("Fetched workshops:", response.data);
    } catch (error) {
      handleError(error);
    }
  },

  updateWorkshop: async (workshopId: number, form: WorkshopForm) => {
    const metersNumber = Number(form.meters);

    if (form.meters.trim() === "" || !Number.isFinite(metersNumber)) {
      toast.error(getTranslation().messages.invalidMeters);
      return false;
    }
    try {
      const response = await axios.put(`${urlAPI}/workshop/${workshopId}`, {
        customerName: form.customerName,
        productName: form.productName,
        region: form.region,
        meters: metersNumber,
      });
      toast.success(
        response.data.message || getTranslation().messages.workshopUpdated,
      );

      const updated: Workshop = response.data;

      set((state) => ({
        workshops: state.workshops.map((w) =>
          w.id === workshopId ? updated : w,
        ),
      }));
      return true;
    } catch (error) {
      handleError(error);
      return false;
    }
  },
}));
