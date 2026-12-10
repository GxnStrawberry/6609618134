/**
 * หน้า 3 — Modal เลือกวัตถุดิบ  (30 คะแนน)
 * เปิดทับอยู่บนหน้าฟอร์ม ไม่มีเส้นทางของตัวเอง
 *
 * TODO ที่ต้องทำให้ครบตามดีไซน์
 *  - ฉากหลังทึบ และ dialog กว้าง 760px
 *  - chip หมวดหมู่แบบเลือกได้หลายอัน
 *  - ช่องค้นหาปิดไว้จนกว่าจะติ๊กหมวดหมู่อย่างน้อย 1 อัน
 *  - ห้ามยิง GET /api/ingredients ก่อนติ๊กหมวดหมู่
 *  - ตารางผลลัพธ์ เลือกได้หลายรายการ พร้อมตัวนับท้าย modal
 *  - ปุ่มเพิ่มวัตถุดิบที่เลือก ปิดไว้เมื่อยังไม่ติ๊ก
 *  - ส่งรายการที่เลือกกลับไปเป็นแถวในตารางของหน้าฟอร์ม
 */
import { useState ,useEffect } from 'react';
import './IngredientPickerModal.css' ;
import { listIngredientCategories } from '../api/client';
import { listIngredients } from '../api/client';

export default function IngredientPickerModal({ open, onClose, onConfirm }) {
  const [search , setSearch] = useState("");
  const [categories , setCategories] = useState([]);
  const [selectcheck , setSelectcheck] = useState([]);
  const [items , setItems] = useState([]);
  const [picked , setPicked] = useState({});

  useEffect(() => {
    if (!open)
      return
    setSearch("");
    setSelectcheck([]);
    setItems([]);
    setPicked({});
    listIngredientCategories()
      .then((res) => setCategories(res.data.filter((c) => c.id !== "dry")))
      .catch(() => setCategories([]));
  }, [open])

  useEffect(() => {
    if (!open)
      return
    if(selectcheck.length === 0){
      setItems([])
      return ; 
    }
    listIngredients({
      categories : selectcheck.join(","),
      q : search.trim() , 
    })
      .then((res) => setItems(res.data || []))
      .catch(() => setItems([]));

  }, [open , selectcheck , search])
  
  const toggleCat = (id) =>
    setSelectcheck((prev) => 
      prev.includes(id) ? prev.filter((c) =>  c !== id) : [...prev ,id ]
  );

  

  const noCategory = selectcheck.length === 0 ;

  

  const handleSearchBar = (e) => {
  setSearch(e.target.value)
  };

  const toggleItem = (item) => {
    setPicked((prev) => {
      const next = {...prev}
      if(next[item.id]){
        delete next[item.id];
      } else {
        next[item.id] = item ;
      }
      return next ; 
    })

  }
  const Listpicked = Object.values(picked);
  
  const selectAll = items.length > 0 && items.every((it) => Boolean(picked[it.id])) ; 

  const selectAlltoggle = (checked) => {
    setPicked((prev) => {
      const next = {...prev};
      items.forEach((it) => (checked ? (next[it.id] = it) : delete next[it.id]))
      return next ; 


    })
  };



  if (!open) return null;
  
  return (
    <div className="dialog-card" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-card" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <div className='head-modal'>
          <div>
            <h2>เลือกวัตถุดิบ</h2>
            <p>เลือกหมวดหมู่ก่อน แล้วติ๊กวัตถุดิบที่ต้องการเพิ่มเข้าตาราง</p>
          </div>
          <button className='moal-close' onClick={onClose}>X</button>
        </div>
          

          <div className='modal-body'>
            <div className='group-check'>
              <label>หมวดหมู่ *</label>
              <span className='chosenest'> (เลือกได้มากกว่า 1 หมวด)</span>
              <div className='chip-list'>
                {categories.map((cat) => {
                  const checked = selectcheck.includes(cat.id);
                  return(
                    <label className={`chip ${checked ? 'chip-on' : ''}`} key={cat.id}>
                      <input type='checkbox' checked={checked}  onChange={() => toggleCat(cat.id)}></input>
                      {cat.name}
                    </label>
                  )
                })}
              </div>
             
            </div>

            <label>ค้นหาวัตถุดิบ</label>
            <div className='filed-group'>
            <input type='text' placeholder={noCategory ?"เลือกหมวดหมู่ก่อนจึงจะค้นหาได้" :"พิมพ์ชื่ออาหาร หรือวัตถุดิบ"} value={search} disabled={noCategory} onChange={handleSearchBar}></input>
            </div>
            
            <div className='excel-modal'>
              <table>
                <thead>
                  <tr>
                    <th><input type='checkbox' disabled={noCategory || items.length === 0} checked={selectAll} onChange={(e) => selectAlltoggle(e.target.checked)}></input></th>
                    <th>ชื่อวัตถุดิบ</th>
                    <th>ต้นทุน</th>
                  </tr>
                </thead>
                <tbody>
                  {noCategory ? (
                    <tr>
                      <td className="empty-modal" colSpan={3}>
                        <div className='modal-empty-box'>
                          <svg width='36' height='36'viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.75' strokeLinecap='round' strokeLinejoin='round' > <path d='M9 3h6v3H9z' /> <path d='M4 6h16' /> <path d='M6 6l1 14h10l1-14' /> </svg>
                          <div className='tiltle-empty'>เลือกหมวดหมู่ก่อน</div>
                          <div className='tilte-empty'>เลือกหมวดหมู่ด้านบนเพื่อดูรายการวัตถุดิบ</div>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    items.map((item) => {
                      const isChecked = Boolean(picked[item.id])
                      return(
                        <tr className={isChecked ? "row-selectd" : ""} key={item.id} onClick={() => toggleItem(item)}>
                          <td className='check-modal'><input type='checkbox' checked={isChecked} onChange={() => {}}></input></td>
                          <td>{item.name}</td>
                          <td className='modal-price'>฿ {Number(item.costPerUnit).toFixed(2)} / {item.unit}</td>
                        </tr>
                      )
                    })
                    
                  )}

                </tbody>
              </table>
              

            </div>

          </div>
          <div className='modal-footer'>
            <span className='modal-count'>เลือก {Listpicked.length} รายการ</span>
            <div className='modal-footer'>
              <button className='btn-cacel' type='button' onClick={onClose}>ยกเลิก</button>
              <button className='btn-submit' type='button' disabled={Listpicked.length === 0} onClick={() => onConfirm(Listpicked)}>เพิ่มวัตถุดิบที่เลือก</button>

            </div>

          </div>
         
        
      </div>
    </div>
  );
}
