import { useEffect, useState } from 'react';
import { listFoods } from '../api/client.js';
import { useNavigate } from 'react-router-dom';
import './FoodListPage.css' ;
/**
 * หน้า 1 — รายการอาหาร
 *
 * TODO ที่ต้องทำให้ครบตามดีไซน์
 *  - header และแถบหัวเรื่องพร้อมปุ่ม "เพิ่มอาหาร"
 *  - การ์ดค้นหา ใส่ debounce ก่อนยิง API
 *  - ตาราง 4 คอลัมน์ ชื่ออาหาร / วัตถุดิบ / ราคารวมต้นทุน / จัดการ
 *  - empty state เมื่อค้นไม่พบ
 *  - แถบท้ายตาราง จำนวนรายการ และปุ่มแบ่งหน้า
 */
export default function FoodListPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search , setSearch] = useState("")
  const navigate = useNavigate();

  useEffect(() => {
    listFoods({ page: 1, pageSize: 10 })
      .then((res) => {
        console.log(res.data[0]);
        setRows(res.data)})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p style={{ padding: 32 }}>กำลังโหลด…</p>;

  
  const handleSearchBar = (e) => {
    setSearch(e.target.value)
    };


  
  
  return (
    <main  style={{ padding: 32 }}>
      <h1>รายการอาหาร</h1>
      <button className='btn-add' type='button' onClick={() => navigate('/foods/new')}>+ เพิ่มอาหาร</button>
      
      <p>เชื่อมต่อ API ได้แล้ว พบ {rows.length} รายการ — เริ่มสร้าง UI ตามดีไซน์ได้เลย</p>
      
      
      <div className='search-container'>
        <input type='text' placeholder='พิมพ์ชื่ออาหาร หรือวัตถุดิบ' value={search} onChange={handleSearchBar}>
        </input>
      </div>
      
      <div className='table-card'>
        <table>
          <thead>
            <tr>
              <th className='listname-food'>ชื่ออาหาร</th>
              <th className='listname-math'>วัตถุดิบ</th>
              <th className='listname-price'>ราคารวมต้นทุน</th>
              <th className='listname-edit'>จัดการ</th>
            </tr>
          </thead>
            <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td>{r.name}</td>
                <td>{r.ingredientSummary}</td>
                <td> ฿ {r.totalCost.toFixed(2)}</td>
                <td></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className='table-footer'>
          <span>แสดง {rows.length} รายการ</span>

        </div>
      </div>
      {/* <ul className='food-rows-container'>
        {rows.map((r) => (
          
          <li key={r.id}>
            {r.name} — ฿ {r.totalCost.toFixed(2)}
          </li>
        ))}
      </ul> */}
    </main>
  );
}
