import { Router } from 'express';
import {
    getYokais,
    getYokai,
    createYokai,
    updateYokai,
    deleteYokai
} from '../funciones/controles/yokais.js';

const router = Router();

router.get('/', getYokais);
router.get('/:Yokai', getYokai);
router.post('/', createYokai);
router.put('/:Yokai', updateYokai);
router.delete('/:Yokai', deleteYokai);

export default router;