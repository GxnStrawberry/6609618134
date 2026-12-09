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

export default function IngredientPickerModal({ open, onClose, onConfirm }) {
  const [search , setSearch] = useState("");
  const [categories , setCategories] = useState([]);
  const [selectcheck , setSelectcheck] = useState([]);

  useEffect(() => {
    if (!open)
      return
    setSearch("");
    setSelectcheck([]);
    listIngredientCategories()
      .then((res) => setCategories(res.data.filter((c) => c.id !== "dry")))
      .catch(() => setCategories([]));
  }, [open])
  
  const toggleCat = (id) =>
    setSelectcheck((prev) => 
      prev.includes(id) ? prev.filter((c) =>  c !== id) : [...prev ,id ]
  );


  

  const handleSearchBar = (e) => {
  setSearch(e.target.value)
  };


  if (!open) return null;
  
  return (
    <div className="dialog-card" role="dialog" aria-modal="true" >
      <div className="modal-card" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <div className='head-modal'>
          <div>
            <h2>เลือกวัตถุดิบ</h2>
            <p>เลือกหมวดหมู่ก่อน แล้วติ๊กวัตถุดิบที่ต้องการเพิ่มเข้าตาราง</p>
            <button onClick={onClose}>ปิด</button>
          </div>
          <div className='modal-body'>
            <label>หมวดหมู่ *</label>
            <span> (เลือกได้มากกว่า 1 หมวด)</span>
            <div>
              {categories.map((cat) => {
                const checked = selectcheck.includes(cat.id);
                return(
                  <label className={`chip ${checked ? 'chip-on' : ''}`} key={cat.id}>
                    <input type='checkbox' checked={checked} onChange={() => toggleCat(cat.id)}></input>
                    {cat.name}
                  </label>
                )
              })}
             
            </div>
            <input type='text' placeholder='พิมพ์ชื่ออาหาร หรือวัตถุดิบ' value={search} onChange={handleSearchBar}></input>
            

          </div>

        </div>
      <p>ยังไม่ได้ทำ — ดูรายการงานในคอมเมนต์หัวไฟล์</p>
      </div>
    </div>
  );
}
