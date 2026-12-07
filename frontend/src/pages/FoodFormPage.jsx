/**
 * หน้า 2 — ฟอร์มเพิ่ม/แก้ไขอาหาร  (50 คะแนน ส่วนที่หนักที่สุด)
 *
 * TODO ที่ต้องทำให้ครบตามดีไซน์
 *  - โหมด edit ต้องยิง GET /api/foods/:id มาเติมค่าตั้งต้น
 *  - ช่องชื่ออาหาร และ textarea คำอธิบายเมนู
 *  - ตารางวัตถุดิบ ชื่อและต้นทุน/หน่วยเป็นแบบอ่านอย่างเดียว
 *  - คอลัมน์รวม = ปริมาณ × ต้นทุน/หน่วย คำนวณสดระหว่างพิมพ์
 *  - เลือกหลายแถว select all และปุ่มลบที่เลือก
 *  - กางคำอธิบายรายแถว แยกอิสระต่อแถว
 *  - empty state ของตาราง
 *  - validation ทุกกฎ และแถบสรุปข้อผิดพลาดด้านบน
 *  - ปุ่มบันทึกยิง POST หรือ PUT แล้วพาไปหน้ารายละเอียด
 *  - ถ้า API คืน 422 ให้ map err.fields ลงแต่ละช่อง
 */
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './FoodFormPage.css';
import { getFood } from '../api/client';
import { useParams } from 'react-router-dom';


export default function FoodFormPage({ mode }) {
  const [namefood , setNamefood] = useState("");
  const [note ,setNote ] = useState("");
  const [loading ,setLoading] = useState(mode === "edit");
  const {id} = useParams() ; 

  useEffect (() => {
    if (mode === 'edit' && id)
      setLoading(true);
      getFood(id)
      .then((res) =>{ 
        const food =  res.data; 
        setNamefood(food.name)
        setNote(food.description)
      })
      .finally(() => setLoading(false))
      
  }, [mode , id])
  






  return (
    <main className='form-page' >
      <p className='Link-back'><Link to='/foods'>← กลับไปรายการอาหาร</Link></p>
      <h1>{mode === 'edit' ? 'แก้ไขอาหาร' : 'เพิ่มอาหาร'}</h1>
      <p>กรอกชื่ออาหารและวัตถุดิบ ช่องที่มี * จำเป็นต้องกรอก</p>
      <section className='food-card'>

      
      <div  className='namefood-container'>ข้อมูลอาหาร</div>
      <div className='filed-food'>
        <label htmlFor='food-name'>ชื่ออาหาร *</label>
        <input className="inputfood-name"  type='text' placeholder='เช่น ข้าวผัดกะเพราไก่' value={namefood} onChange={(e) => setNamefood(e.target.value)}></input>
      </div>
      
      <div className='tiltle-container'>
        <label htmlFor='food-note'>คำอธิบายเมนู</label>
        <textarea className="inputiltle-food"  type='text' placeholder='อธิบายเมนูสั้นๆ เช่น รสชาติ หรือวิธีเสิร์ฟ' rows={4} value={note} onChange={(e) => setNote(e.target.value)}></textarea>
      </div>
      </section>

      <div>
        <section className='form-math'>
          <div className='namemath-container'>วัตถุดิบ *</div>
          <p className='math-tiltle'>วัตถุดิบเลือกจากข้อมูลในระบบ ชื่อและต้นทุน/หน่วยจึงแก้ในหน้านี้ไม่ได้ คอลัมน์รวมคำนวณจาก ปริมาณ x ต้นทุน/หน่วย</p>

        </section>
      </div>

    </main>
  );
}
