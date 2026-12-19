import { useCallback } from "react";
import { useAxios } from "../axios";
import { AVATAAARS_BASE_URL, AVATAAARS_RESOURCES } from './constants';

export function AvaatarApi() {
    const instance = useAxios(AVATAAARS_BASE_URL);

    async function getResource(path) {
        try {
            const response = await instance.get(path);
            return response.data;
        } catch (error) {
            console.error(error);
            return null;
        }
    }

    return useCallback({
        getStyles: () => getResource(AVATAAARS_RESOURCES.STYLES),
        getAccessories: () => getResource(AVATAAARS_RESOURCES.ACCESSORIES),
        getClothes: () => getResource(AVATAAARS_RESOURCES.CLOTHES),
        getEyebrows: () => getResource(AVATAAARS_RESOURCES.EYEBROWS),
        getEyes: () => getResource(AVATAAARS_RESOURCES.EYES),
        getFacialHair: () => getResource(AVATAAARS_RESOURCES.FACIAL_HAIR),
        getMouths: () => getResource(AVATAAARS_RESOURCES.MOUTHS),
        getSkin: () => getResource(AVATAAARS_RESOURCES.SKIN),
        getTop: () => getResource(AVATAAARS_RESOURCES.TOP),
    }, [instance]);

}