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
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import './FoodDetailPage.css';
import { deleteFood } from '../api/client';

export default function FoodDetailPage() {
  const {id} = useParams() ; 
  const [food , setFood] = useState(null) ; 
  const [loading , setLoading] = useState(true);
  const [error , setError] = useState(false);
  const navigate = useNavigate();
  const [deleteing , setDeleteing] = useState(false);
  const [openReady,setOpenReady] = useState(false);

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

  const handleDelete = async () => {
    setDeleteing(true);
    try {
      await deleteFood(id);
      navigate('/foods')
    }catch (err){
      setDeleteing(false)
      setOpenReady(false)
    }
  };
  

  return (
    <main className='main-container' style={{ padding: 32 }}>
      <div className='breadcrumb'>
      <Link to='/foods'>รายการอาหาร  </Link> 
      <span>/ {food.name}</span>
      </div>

      <div className='food-header'>
        <div className='food-info'>
          <h1>{food.name}</h1>
          <p>{food.description}</p>
        </div>
        <div className='food-action'>
          <button className='btn-delet' type='button' onClick={() =>setOpenReady(true)}>ลบ</button>
          <button className='btn-edit' onClick={() => navigate(`/foods/${food.id}/edit`)} >แก้ไข</button>
        </div>
      </div>

      <section className='food-card'>
        <h2>วัตถุดิบ</h2>
        <table>
        <thead > 
          <tr>
            <th className='excel-math'>ชื่อวัตถุดิบ</th>
            <th className='excel-total'>ปริมาณ</th>
            <th className='excel-total'>ต้นทุน/หน่วย (บาท)</th>
            <th className='excel-sumtotal'>รวม (บาท)</th>
          </tr>
        </thead>
        <tbody>
          {food.ingredients.map((ing) => (
            <tr key={ing.ingredientsId}>
              <td >
                <div>{ing.name}</div>
                {ing.note && <div>{ing.note}</div>}
              </td>
              <td className='sub-total'>{ing.quantity}</td>
              <td className='sub-total'>฿ {ing.costPerUnit.toFixed(2)}</td>
              <td className='sum-total'>฿ {ing.lineTotal.toFixed(2)}</td>
            </tr>
          ))}

        </tbody>

        <tfoot className='footer-card'> 
          <tr>
            <td className='total-label' colSpan={3}>ราคารวมต้นทุน</td>
            <td className='sum-total'>฿ {food.totalCost.toFixed(2)}</td>
          </tr>
        </tfoot>
      </table>

      
    </section>
    {openReady && (
      <div className='delete-card' role='dialog' aria-modal = "true" onClick={() => !deleteing && setOpenReady(false)}>
        <div className='delete-box' onClick={(e) => e.stopPropagation()}>
          <h3>ยืนยันที่จะลบ</h3>
          <p>ตุณต้องการลบเมนู<strong>"{food.name}"</strong>ใช่หรือไม่ ?</p>
          <div className='delete-actions'>
            <button className="btn-cancel" type='button' disabled={deleteing} onClick={() => setOpenReady(false)}>ยกเลิก</button>
            <button className='btn-confirm' type='button' disabled={deleteing} onClick={handleDelete}>{deleteing ? "กำลังลบ...": "ยืนยันการลบ"}</button>
          </div>
        </div>
      </div>
    )}

    </main>
  );
}
