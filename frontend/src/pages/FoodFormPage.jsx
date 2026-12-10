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
import { Link, useNavigate } from 'react-router-dom';
import './FoodFormPage.css';
import { getFood, updateFood , createFood , ApiError } from '../api/client';
import { useParams } from 'react-router-dom';
import { Navigate } from 'react-router-dom';
import IngredientPickerModal from '../components/IngredientPickerModal.jsx' ; 


export default function FoodFormPage({ mode }) {
  const [namefood , setNamefood] = useState("");
  const [note ,setNote ] = useState("");
  const [loading ,setLoading] = useState(mode === "edit");
  const {id} = useParams() ; 
  const [ingredient , setIngredient] = useState([]) ; 
  const [error , setError] = useState({});
  const [openModal , setOpenModal] = useState(false) ; 
  const [save , setSave] = useState(false) ;
  const navigate = useNavigate();


  useEffect (() => {
    if (mode !== 'edit' || !id)
      return ; 
      setLoading(true);
      getFood(id)
      .then((res) =>{ 
        const food =  res.data; 
        setNamefood(food.name)
        setNote(food.description || "")
        setIngredient(
          (food.ingredients || []).map((item) => ({
            ...item , 
            quantity: String(item.quantity),
            note: item.note || "" , 
            selected : false , 
            isNotOpen : false,
          }))
        )
      })
      .finally(() => setLoading(false))

  }, [mode , id])

  const updateRow = (index , field , value) => {
    setIngredient((perv) => 
      perv.map((item , i ) =>
        i === index ? {...item , [field] : value } : item
  ));
  }

  const sumtotal = ingredient.reduce(
    (sum , item) => sum + (parseFloat(item.quantity) || 0 ) * Number(item.costPerUnit), 0 
  );
    
  const countSum = ingredient.filter((it) => it.selected).length
  const deleteCheck = () => 
    setIngredient ((perv) => perv.filter((it) => !it.selected));
  
  const addmodal = (e) => {
    const newRows = e.map((it) => ({
      ingredientId : it.id ,
      name : it.name,
      unit:it.unit,
      costPerUnit : it.costPerUnit,
      quantity : "",
      note : "",
      selected : false ,
      isNotOpen : false,

    }));
    setIngredient([...ingredient, ...newRows])
    setOpenModal(false);
  }
  const handleError = (e) => {
    if (e.status === 422 && e.fields){
      const apiError = {};
      Object.entries(e.fields).forEach(([key , msg]) => {
        const match = key.match(/^ingredients\[(\d+)\]\.quantity$/);
        if (match){
          apiError[Number(match[1])] = msg
        }
      })
      const sumLable = [] ;
      if (e.fields.name) 
        sumLable.push ("ชื่ออาหาร")
      if (e.fields.ingredients || Object.keys(apiError).length > 0){
        sumLable.push("วัตถุดิบ")
      }
      setError({
        ...e.fields, 
        rowErrors : apiError,
        summary : sumLable.length > 0
          ? `กรุณากรอกข้อมูลที่จำเป็นให้ครบ: ${sumLable.join(", ")}`
          : e.message || "ข้อมูลไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง",
      })
    }else {
      setError({summary:e.message || "เกิดข้อผิดพลาดในการบันทึกข้อมูล"})
    }
  }


  const handleSave = async () => {
    const err = {}; 
    const rowErrors = {} ; 
    const sumLable = []
    
    if (!namefood.trim()){
      err.name = "กรุณากรอกชื่ออาหาร"
      sumLable.push("ชื่ออาหาร")
    }
    if (ingredient.length === 0){
      err.ingredients = "กรุณาเพิ่มวัตถุดิบอย่างน้อย 1 รายการ"
      sumLable.push("วัตถุดิบ")
    }else {
      let haveQty = false ; 
      ingredient.forEach((it , idx) =>{
        const raw = String(it.quantity).trim() ; 
        const num = parseFloat(raw);
        if (!raw){
          rowErrors[idx] = "กรุณากรอกปริมาณ" ; 
          haveQty = true ; 
        } else if (isNaN(num) || num <= 0){
          rowErrors[idx] = "ปริมาณต้องมากกว่า 0"
          haveQty = true ;
        }
      })
      if (haveQty){
        err.rowErrors = rowErrors ; 
        sumLable.push("วัตถุดิบ")

      }
    
    
      
    }
    if (Object.keys(err).length > 0){
      err.summary = `กรุณากรอกข้อมูลที่จำเป็นให้ครบ: ${sumLable.join(", ")}`
      return setError(err) ;
    }
       
    setError({});
    setSave(true);
    const body = {
      name : namefood.trim(),
      description : note.trim() , 
      ingredients : ingredient.map((it) => ({
        ingredientId : it.ingredientId , 
        quantity : parseFloat(it.quantity),
        note : it.note.trim(),
      })),
    }
    try {
      const res = mode === "edit" ? await updateFood(id , body) : await createFood(body);
      navigate(`/foods/${res?.data?.id || id}`)
    } catch (e){
      handleError(e);
    }finally {
      setSave(false);
    }
  }

  const deleteRows = (index) => {
    setIngredient((prev) => prev.filter((_ , i)=> i !== index))
  } ; 

  const selectAll = ingredient.length > 0 && ingredient.every((it) => it.selected) ; 

  const selectAlltoggle = (checked) => {
    setIngredient((prev) => prev.map((it) => ({...it , selected : checked})))
  };





  return (
    <main className='form-page' >
      <p className='Link-back'><Link to='/foods'>← กลับไปรายการอาหาร</Link></p>
      <h1>{mode === 'edit' ? 'แก้ไขอาหาร' : 'เพิ่มอาหาร'}</h1>
      <p>กรอกชื่ออาหารและวัตถุดิบ ช่องที่มี * จำเป็นต้องกรอก</p>
      {error.summary && (
        <div className='error-banner' role='alt'>{error.summary}</div>
      )}

      <section className='food-container'>
      <div  className='namefood-container'>ข้อมูลอาหาร</div>
      <div className='filed-food'>
        <label htmlFor='food-name'>ชื่ออาหาร *</label>
        <input className={`inputfood-name ${error.name ? 'input-error' : ''}` } type='text' placeholder='เช่น ข้าวผัดกะเพราไก่' value={namefood} onChange={(e) => setNamefood(e.target.value)}></input>
        {error.name && 
        <p className='error-inputfood-name'>{error.name}</p>
        }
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

          


          <table className='table-name'>

            <thead>
              <tr>
              <th><input type='checkbox' disabled={ingredient.length === 0} checked={selectAll} onChange={(e) =>selectAlltoggle(e.target.checked)}></input></th>
              <th>ชื่อวัตถุดิบ</th>
              <th>ปริมาณ</th>
              <th>ต้นทุน/หน่วย (บาท)</th>
              <th>รวม (บาท)</th>
              <th></th>
              </tr>
            </thead>
            <tbody>
              {ingredient.length === 0? (
                <tr>
                  <td className='empty-trash' colSpan={6}>
                    <div className='empty-container'>
                      <svg width='36' height='36'viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.75' strokeLinecap='round' strokeLinejoin='round' > <path d='M9 3h6v3H9z' /> <path d='M4 6h16' /> <path d='M6 6l1 14h10l1-14' /> </svg>
                      <p className='title-label'>ยังไม่มีวัตถุดิบ</p>
                      <p className='title-empty'>เลือกวัตถุดิบจากระบบเพื่อระบุส่วนประกอบของอาหารนี้</p>
                      <button className='Add-opion' type='button' onClick={() => setOpenModal(true)}>+ เพิ่มวัตถุดิบ</button>
                    </div>
                  </td>
                </tr>
              ) : (
                ingredient.map((item , index) => {
                  const linetotally = (parseFloat(item.quantity)|| 0) * Number(item.costPerUnit);
                  return(
                    <tr key={item.ingredientId}>

                    <td className='cell-check'>
                      <input type='checkbox' checked={item.selected} onChange={(e) =>updateRow(index , "selected" , e.target.checked)}></input>
                    </td>
                    <td className='cell-name'>
                      <div>{item.name}</div>
                      <button type="button" onClick ={() => updateRow(index, "isNotOpen" , !item.isNotOpen)} >{item.isNotOpen ? "⌄ ซ่อนคำอธิบาย" :"› เพิ่มคำอธิบาย"}</button>
                      {item.isNotOpen && (
                        <textarea rows={2} value={item.note} onChange={(e) => updateRow(index , "note" , e.target.value)}></textarea>
                      )}
                    </td>
                    <td className='cell-quantity'>
                      <input className={`total-quantity ${error.rowErrors?.[index] ? 'input-error' : ''}`} type='number' step="any" value={item.quantity} onChange={(e) => updateRow(index , "quantity" , e.target.value) }></input>
                      {error.rowErrors?.[index] && (
                        <p className='error-row'>{error.rowErrors[index]}</p>
                      )}
                    </td>
                    <td>฿ {Number(item.costPerUnit).toFixed(2)}</td>
                    <td>฿ {linetotally.toFixed(2)}</td>
                    <td className='btn-del'><button type='button' onClick={() => deleteRows(index)}><svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'> <path d='M3 6h18' /> <path d='M8 6V4h8v2' /> <path d='M19 6l-1 14H6L5 6' /> <path d='M10 11v6' /> <path d='M14 11v6' /> </svg></button></td>
                    
                  </tr>
                  );
                })
              )}
            </tbody>
            {ingredient.length > 0 && (
            <tfoot className='footer-card'>
              <tr>
                <td className='totaly-label' colSpan={4}>ราคารวมต้นทุน</td>
                <td className='totaly-sum'>฿ {sumtotal.toLocaleString('en-US' , {minimumFractionDigits: 2, maximumFractionDigits: 2})} </td>
                <td></td>
              </tr>
            </tfoot>
            )}
            
          </table>
          <div>
          <button className='Add-options' type='button' onClick={() => setOpenModal(true)} > + เพิ่มวัตถุดิบ</button>
          <button className='btn-button' type='button' disabled={countSum === 0} onClick={deleteCheck}>{countSum > 0 ? `ลบที่เลือก (${countSum})`:"ลบที่เลือก "}</button>
          </div>


        </section>
      </div>
      <IngredientPickerModal open={openModal} onClose = {() => setOpenModal(false)} onConfirm={addmodal}></IngredientPickerModal>
      <div className='btn-action'>
        <button className='cancle-btn' type='button' disabled={save} onClick={() => navigate(mode === 'edit' ? `/foods/${id}` : '/foods')}>ยกเลิก</button>
        <button className='save-Menu' type='button' disabled={save} onClick={handleSave}>บันทึกอาหาร</button>
      </div>

    </main>
  );
}
