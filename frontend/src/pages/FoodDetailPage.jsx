/**
 * หน้า 4 — รายละเอียดอาหาร
 *
 * TODO ที่ต้องทำให้ครบตามดีไซน์
 *  - ยิง GET /api/foods/:id ตอนเปิดหน้า
 *  - breadcrumb หัวเรื่อง คำอธิบายเมนู และปุ่มลบ/แก้ไข
 *  - ตารางวัตถุดิบ ใช้คอลัมน์ชุดเดียวกับหน้าฟอร์ม พร้อมแถวราคารวม
 *  - คำอธิบายรายแถวแสดงเป็นบรรทัดเล็กใต้ชื่อวัตถุดิบ
 *  - modal ยืนยันการลบ กดยืนยันแล้วยิง DELETE และกลับหน้ารายการ
 */
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getFood } from '../api/client';
import './FoodDetailPage.css';

export default function FoodDetailPage() {
  const {id} = useParams() ; 
  const [food , setFood] = useState(null) ; 
  const [loading , setLoading] = useState(true);
  const [error , setError] = useState(false);

  useEffect (() => {
    getFood(id)
    .then((res) => setFood(res.data))
    .catch(() => setError(true))
    .finally(() => setLoading(false));
  } , [id])

  if (loading){
    return 
  }
  if (error){
    return
  }

  return (
    <main style={{ padding: 32 }}>
      <h1>{food.name}</h1>
      <p>{food.description}</p>
      
      <div>
        <thead className='food-card'> <h2>วัตถุดิบ</h2>
          <tr className='excel-math'>
            <th>ชื่อวัตถุดิบ</th>
            <th>ปริมาณ</th>
            <th>ต้นทุน/หน่วย (บาท)</th>
            <th>รวม (บาท)</th>
          </tr>
        </thead>
        <tbody>
          {food.ingredients.map((ing) => (
            <tr key={ing.ingredients}>
              <td>
                <div>{ing.name}</div>
                {ing.note && <div>{ing.note}</div>}
              </td>
              <td>{ing.quantity}</td>
              <td>฿ {ing.costPerUnit.toFixed(2)}</td>
              <td>฿ {ing.lineTotal.toFixed(2)}</td>

             
            </tr>
          ))}

        </tbody>

      </div>



    </main>
  );
}
