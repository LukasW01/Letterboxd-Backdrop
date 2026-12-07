import * as yup from 'yup';
import {IMG_REGEX} from "./regex";

export const img = yup.object().shape({
    image: yup.string()
        .required()
        .url()
        .matches(IMG_REGEX),
});