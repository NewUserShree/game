import { useDispatch, useSelector } from 'react-redux';

// Plain JS project, but centralizing these means every component imports
// from one place — swapping to TS later only touches this file.
export const useAppDispatch = () => useDispatch();
export const useAppSelector = useSelector;
