import type { Product } from '../types'

export function FoodArt({ type, className = '' }: { type: Product['art'] | 'burger'; className?: string }) {
  if (type === 'drink') return <svg className={className} viewBox="0 0 180 150" role="img" aria-label="Иллюстрация напитка"><ellipse cx="91" cy="133" rx="55" ry="9" fill="#171817" opacity=".12"/><path d="M57 38h70l-8 84a9 9 0 0 1-9 8H74a9 9 0 0 1-9-8z" fill="#f5c94e"/><path d="M63 60h59l-5 60H72z" fill="#df4b36"/><path d="m105 15 9 3-26 51-7-4z" fill="#f8ead2" stroke="#171817" strokeWidth="4"/><circle cx="107" cy="48" r="10" fill="#f5c94e"/><path d="M65 76h55v11H64z" fill="#f27356"/><ellipse cx="92" cy="38" rx="35" ry="10" fill="#fff8e8"/></svg>
  if (type === 'fries') return <svg className={className} viewBox="0 0 180 150" role="img" aria-label="Иллюстрация картофеля фри"><ellipse cx="91" cy="132" rx="54" ry="8" fill="#171817" opacity=".12"/><path d="m53 63 13-42q2-8 9-4l8 4 10-24q3-7 9-3l8 6 14-19q5-6 10 0l8 8 2 2-13 77z" fill="#f4c34a"/><path d="m53 58 80 2-7 68a13 13 0 0 1-13 12H74a13 13 0 0 1-13-12z" fill="#df4b36"/><path d="m69 72 50 1-2 14-49-2z" fill="#f6ae38"/><path d="M67 106q24 12 53 1" fill="none" stroke="#f27356" strokeWidth="6" strokeLinecap="round"/></svg>
  if (type === 'wings') return <svg className={className} viewBox="0 0 180 150" role="img" aria-label="Иллюстрация закуски"><ellipse cx="90" cy="127" rx="61" ry="13" fill="#f7e9d1"/><ellipse cx="90" cy="123" rx="54" ry="10" fill="#e8d4b7"/><path d="M50 77q-9-22 11-28 11-3 19 8 10-23 29-13 14 8 5 25 20-3 22 14 1 15-17 20-15 5-29-2-21 12-38-1-18-13-2-23z" fill="#dc7042" stroke="#a94931" strokeWidth="4"/><path d="m59 73 14-8m26 27 20-8m-45 17 15-10" stroke="#f3c978" strokeWidth="5" strokeLinecap="round"/><circle cx="135" cy="66" r="12" fill="#f5c94e"/></svg>
  const combo = type === 'combo'
  return <svg className={className} viewBox="0 0 220 160" role="img" aria-label={combo ? 'Иллюстрация комбо' : 'Иллюстрация бургера'}>
    <ellipse cx="108" cy="143" rx="82" ry="10" fill="#171817" opacity=".14"/>
    {combo && <g transform="translate(126 13) scale(.58)"><path d="m1 66 13-40q2-8 9-4l8 4 9-24q3-7 9-3l8 6 14-18q5-6 10 0l8 8 3 2-13 76z" fill="#f4c34a"/><path d="m1 63 80 2-7 66a13 13 0 0 1-13 12H22a13 13 0 0 1-13-12z" fill="#df4b36"/></g>}
    <g transform={combo ? 'translate(-5 5) scale(.88)' : undefined}>
      <path d="M35 91q2-39 72-39 66 0 72 39z" fill="#e9a84c" stroke="#b86d31" strokeWidth="4"/>
      <path d="M37 95h138l-7 13-17-5-17 9-20-7-22 7-18-8-29 7z" fill="#67a955"/>
      <path d="M40 107h132l-4 10-20 6-28-5-24 7-24-5-31 4z" fill="#f3c64e"/>
      <path d="M42 118h128q-7 18-17 18H60q-12 0-18-18" fill="#56352c"/>
      <path d="M41 87q4-40 66-40 63 0 68 40z" fill="#f3bc69" stroke="#bd773a" strokeWidth="4"/>
      <ellipse cx="74" cy="65" rx="4" ry="2" fill="#fff0ca" transform="rotate(-20 74 65)"/><ellipse cx="102" cy="56" rx="4" ry="2" fill="#fff0ca" transform="rotate(-20 102 56)"/><ellipse cx="131" cy="66" rx="4" ry="2" fill="#fff0ca" transform="rotate(-20 131 66)"/>
    </g>
    {combo && <g transform="translate(169 76) scale(.35)"><path d="M0 0h95l-8 110a10 10 0 0 1-10 9H19a10 10 0 0 1-10-9z" fill="#df4b36"/><path d="M12 19h70" stroke="#f8ead2" strokeWidth="8"/></g>}
  </svg>
}
