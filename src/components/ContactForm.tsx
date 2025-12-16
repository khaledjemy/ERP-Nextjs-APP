"use client";
import React, { useState, useEffect } from "react";
import DataTable, { TableColumn } from "react-data-table-component";
import ActionMenu from "@/components/ActionMenu";
import Loader from "@/components/Loader";
import { useDispatch, useSelector } from "react-redux";
import { fetchPhones,AddPhone, deletePhone,  clearSelectedPhone ,  updatePhone} from "@/store/slices/PhoneSlice";
import { fetchAddresss,AddAddress,   clearSelectedAddress ,  updateAddress} from "@/store/slices/AddressSlice";
import {fetchContacts,   clearSelectedContact ,  updateContact  } from "@/store/slices/ContactSlice";
import{fetchAreas} from "@/store/slices/AreasSlice";
import { fetchSections } from "@/store/slices/SectionsSlice";
import { useRouter } from "next/navigation";

import { AppDispatch, RootState } from "@/store/store";
import { toast } from "react-toastify";


interface Phone {
  Serial: number;
  Tel: string;
  AccountSerial: number;
  MainPhone: boolean;
  Result?: string;
}

interface Address {
  Serial: number;
  Street: string;
  AreaName: string;
  SectionName: string;
  AreaID: number;
  SectionNo: number;
  MainAddress: boolean;
  BuildingNo: string;
  RowNo: string;
  FlatNo: string;
  Result?: string;
}

interface Contact {
  Serial: number;
  AccSerial: string;
  Email: string;
  WhatsApp: string;
  Facebook: string;
  Telegram: string;
  Instagram: string;
  Twitter: string;
  LinkedIn: string;
  Result?: string;
}

interface ContactFormProps {
  Contact?: Contact[];
  phones?: Phone[];
  Id: number;
  addresses?: Address[];
  loader?: any;
  onSave?: (data: any) => void;
}

const ContactForm: React.FC<ContactFormProps> = ({

  Id=0,

  onSave,
}) => {


    const dispatch = useDispatch<AppDispatch>();
    const {Phones,loading,error} = useSelector((state: RootState) => state.Phones);
    const {Addresss  ,loadingAddress,errorAddress} = useSelector((state: RootState) => state.Addresses);
    const {Contacts,loadingContact,errorContact} = useSelector((state: RootState) => state.Contacts);
    const {Areas} = useSelector((state: RootState) => state.Areas);
    const {Sections} = useSelector((state: RootState) => state.Sections);
    const [phoneList, setPhoneList] = useState<Phone[]>([]);
    const [addressList, setAddressList] = useState<Address[]>([]);
    const [formData, setFormData] = useState<Contact[]>([]);

  useEffect(() => {
        dispatch(fetchPhones(Id));
        dispatch(fetchAddresss(Id));
        dispatch(fetchContacts(Id));
        dispatch(fetchAreas());
        dispatch(fetchSections());
  },[Id] );
   //  console.log("phones",Phones);

useEffect(() => {
  setPhoneList(Phones); 
}, [Phones]);

useEffect(() => {
  if (Addresss && Addresss.length > 0) {
    setAddressList(Addresss);
  }
}, [Addresss]);

useEffect(() => {
  if (Contacts && Contacts.length > 0) {
    setFormData(Contacts[0]);
  }
}, [Contacts]);

  useEffect(() => {
    onSave?.({
      ...formData,
      phones: phoneList,
      addresses: addressList
    });
  }, [formData, loading, loadingAddress]);

  const [showPhoneModal, setShowPhoneModal] = useState(false);
  const [newPhone, setNewPhone] = useState("");
  const [savephone, setSavePhone] = useState(false);
  const [selectedPhone, setSelectedPhone] = useState<Phone | null>(null);

  const addPhone = async() => {
    setSavePhone(false);
  const  dataphnne = {accountSerial:Id,tel:newPhone,MainPhone: false,};

    
 const AddPhonen= await dispatch( AddPhone(dataphnne));
 if(AddPhonen.payload.res==="Inserted"){

  toast.success("تم حفظ  رقم الهاتف بنجاح"); 
 }
    if (!newPhone.trim()) return;

   

    setNewPhone("");
    setShowPhoneModal(false);
  };


const removePhone = async (serial: number) => {
  try {
    const parameters = { accountSerial: Id, Serial: serial };
    const result = await dispatch(deletePhone(parameters));
    if(result.payload.Result === "Deleted"){
      toast.success("تم حذف رقم الهاتف بنجاح");
    } else {
      toast.error("فشل الحذف");
    }
  } catch (err) {
    toast.error("حدث خطأ أثناء الحذف");
  }
};
const openEditPhoneModal=(data:any)=>{
    setShowPhoneModal(true);
    setNewPhone(data.Tel);
    setSelectedPhone(data.Serial);
    setSavePhone(true);
}

const EditPhone = async () => {
  try {

     const parameters = { accountSerial: Id, Serial: selectedPhone,tel:newPhone };
     console.log("parameters",parameters);

     const result = await dispatch(updatePhone(parameters));
    if(result.payload.res === "Updated"){
      toast.success("تم التحديث بنجاح");
    } else {
      toast.error("فشل التحديث");
    }
        setNewPhone("");
        setSavePhone(true);
        setShowPhoneModal(false);

  } catch (err) {
    toast.error("حدث خطأ أثناء التحديث");
  }
}
const saveContact = async () => {
  try {
    console.log("data",formData);
 const   contactParm = {AccSerial:Id, ...formData };
//contactparm
    const updateContacted = await dispatch(updateContact(contactParm));
    if(updateContacted.payload.res === "Updated"|| updateContacted.payload.res === "Inserted"){
      toast.success("تم التحديث بنجاح");
    } else {
      toast.error("فشل التحديث");
    }
  } catch (err) {
    toast.error("حدث خطأ أثناء التحديث");
  }
};

  const phoneColumns: TableColumn<Phone>[] = [
    { name: "الكود", selector: r => r.Serial, width: "90px" },
    { name: "الهاتف", selector: r => r.Tel, grow: 2 },
    {
      name: "أساسي",
      cell: r => (
        <span className={`fw-bold p-1 rounded fs-8 ${r.MainPhone ? "bg-success text-white" : "bg-danger text-white"}`}>
          {r.MainPhone ? "نعم" : "لا"}
        </span>
      ),
      width: "120px"
    },
    {
      name: "الإجراءات",
      cell: (row) => (
        <ActionMenu
          row={row}
          onDelete={() => removePhone(row.Serial)} 
          onEdit={()=> openEditPhoneModal(row)} 
          canDelete
        />
      ),
      width: "140px",
      ignoreRowClick: true,
    }
  ];


  // *********************** العناوين ***********************
  const [showAddressModal, setShowAddressModal] = useState(false);
const [newAddress, setNewAddress] = useState({
  Serial: 0||null,
  SectionName: "",
  SectionNo: 0,
  AreaID: 0,
  AreaName: "",
  BuildingNo: "",
  RowNo: "",
  FlatNo: "",
  Street: "",
  MainAddress: false
});
const [selectedAddress, setSelectedAddress] = useState<number | null>(null);
  const [savesAddress, setSavesAddress] = useState(false);

const openEditAddressModal=(data:any)=>{
    setShowAddressModal(true);
    setNewAddress(data);
    setSavesAddress(true);
    setSelectedAddress(data.Serial);
}
const openAddAddressModal=()=>{
    setShowAddressModal(true);
    setNewAddress({ 
      Serial:0||null,
      SectionName: "",
      SectionNo: 0,
      AreaID: 0,
      AreaName: "",
      BuildingNo: "",
      RowNo: "",
      FlatNo: "",
      Street: "",
      MainAddress: false });
    setSavesAddress(false);
}




  const addressColumns: TableColumn<Address>[] = [
    { name: "الكود", selector: r => r.Serial, width: "90px" },
    { name: "المنطقة", selector: r => r.AreaName, grow: 1 },
    { name: "القسم", selector: r => r.SectionName, grow: 1 },
    { name: "البناء", selector: r => r.BuildingNo, grow: 1 },
    { name: "الشارع", selector: r => r.Street, grow: 2 },
    { name: "المنطقة", selector: r => r.AreaName, grow: 1 },
    { name: "القسم", selector: r => r.SectionName, grow: 1 },
    { name: "البناء", selector: r => r.BuildingNo, grow: 1 },
    { name: "شقة", selector: r => r.FlatNo, grow: 1 },
    { name: "الدور", selector: r => r.RowNo, grow: 1 },
    {
      name: "أساسي",
      cell: r => (
        <span className={`fw-bold p-1 rounded fs-8 ${r.MainAddress ? "bg-success text-white" : "bg-danger text-white"}`}>
          {r.MainAddress ? "نعم" : "لا"}
        </span>
      ),
      width: "120px"
    },
    
    {
      name: "الإجراءات",
      cell: (row) => (
        <ActionMenu
          row={row}
          onDelete={() => removeAddress(row.Serial)}
          onEdit={() => openEditAddressModal(row)}
          canDelete
        />
      ),
      width: "140px",
      ignoreRowClick: true,
    }
  ];
  const addAddress = async() => {
    setSavesAddress(false);
    if (!newAddress.Street.trim()) return;
    const addressparm= {...newAddress,acc_Serial:Id}
    const Addressid= await dispatch(AddAddress(addressparm));
     if(Addressid.payload.res==="Inserted"){

  toast.success("تم حفظ  رقم الهاتف بنجاح"); 
 }


    setNewAddress({ 
      Serial:null,
      SectionName: "",
      SectionNo: 0,
      AreaID: 0,
      AreaName: "",
      BuildingNo: "",
      RowNo: "",
      FlatNo: "",
      Street: "",
      MainAddress: false });
    setShowAddressModal(false);
  };

  const removeAddress = (serial: number) => {
    setAddressList(addressList.filter((a) => a.Serial !== serial));
  };
const saveAddress = async (row: any) => {
  try {
    setNewAddress(row);
     const parameters = { acc_Serial: Id,Serial:selectedAddress, ...row };
    // console.log("parameters",parameters);
      const Addressid= await dispatch(updateAddress(parameters));
    if(Addressid.payload.res === "Updated"){
      toast.success("تم التحديث بنجاح");
    } else {
      toast.error("فشل التحديث");
    }
  } catch (err) {
    toast.error("حدث خطأ أثناء التحديث");
  }
};

  // *********************** واجهة النموذج ***********************
  return (
    <>
      {/* الهواتف */}
      <div className="card card-flush mb-10">
        <div className="card-header p-5 mb-5 d-flex justify-content-between">
          <h4>الهواتف</h4>
          <button className="btn btn-sm btn-primary" onClick={() => setShowPhoneModal(true)}>
            إضافة هاتف
          </button>
        </div>

        <div className="card-body p-5 mx-5">
          {loading ? <Loader /> : 
          <DataTable paginationPerPage={5}
            columns={phoneColumns}
            data={phoneList}
            pagination
            highlightOnHover
            noDataComponent="لا توجد بيانات"
          />
          }
        </div>
      </div>

      {/* وسائل التواصل */}
      <div className="card card-flush py-4 my-10">
                <div className="card-header p-5 mb-5 d-flex justify-content-between">
          <h4>وسائل التواصل الاجتماعي</h4>
          <button className="btn btn-sm btn-primary" onClick={saveContact}>
           حفظ البيانات
          </button>
        </div>
        <div className="card-body p-5 mx-5">
            {loadingContact ? <Loader /> : <>
          {["Email", "WhatsApp", "Telegram", "Facebook", "Instagram", "Twitter", "LinkedIn"].map((key) => (
            <div className="mb-3" key={key}>
              <label className="form-label">{key}</label>
              <input
                type="text"
                name={key}
                className="form-control"
                value={String(formData[key as keyof typeof formData]?? "")}
                onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
              />
            </div>
          ))}
           </>  }
        </div>
       
      </div>
    

      {/* العناوين */}
      <div className="card card-flush py-4 my-10">
        <div className="card-header p-5 mb-5 d-flex justify-content-between">
          <h4>العناوين</h4>
          <button className="btn btn-sm btn-primary" onClick={() =>openAddAddressModal()}>
            إضافة عنوان
          </button>
        </div>

        <div className="card-body p-5 mx-5">
          {loadingAddress ? <Loader /> : 
          <DataTable paginationPerPage={5}
            columns={addressColumns}
            data={addressList}
            pagination
            highlightOnHover
            noDataComponent="لا توجد بيانات"
          />
          }
        </div>
      </div>


      {/* مودال إضافة هاتف */}
      {showPhoneModal && (
        <div className="modal fade show d-block">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                
                <h5>إضافة هاتف</h5>
                <button className="btn-close" onClick={() => setShowPhoneModal(false)}></button>
              </div>
              <div className="modal-body">
                <input
                  type="text"
                  className="form-control"
                  placeholder="رقم الهاتف"
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                />
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowPhoneModal(false)}>إلغاء</button>
                <button className="btn btn-primary" onClick={savephone===false ?addPhone:EditPhone}> {savephone?"تعديل":"اضافة"}</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* مودال إضافة عنوان */}
    {showAddressModal && (
  <div className="modal fade show d-block" style={{ background: "#00000055" }}>
    <div className="modal-dialog modal-dialog-centered">
      <div className="modal-content">

        <div className="modal-header">
          <h4 className="modal-title">{savesAddress ? "تعديل " : "إضافة "} عنوان</h4>
          <button
            type="button"
            className="btn-close"
            onClick={() => setShowAddressModal(false)}
          ></button>
        </div>

        <div className="modal-body">

          {/* القسم */}
          <label className="form-label">القسم</label>
          <select  className="form-select" value={newAddress.SectionNo}
             onChange={(e) => {
    const sec = Sections.find(s => s.SectionNo == e.target.value);
    setNewAddress({
      ...newAddress,
      SectionNo: Number(e.target.value),     // ID
      SectionName: sec?.SectionName  // Text
    });
  }}>
            <option value="">اختيار قسم</option>
            {Sections.map((s) => (
              <option key={s.SectionNo} value={s.SectionNo}>
                {s.SectionName}
              </option>
            ))}
          </select>

          {/* المنطقة */}
          <label className="form-label mt-2">المنطقة</label>
          <select
            className="form-select"
            value={newAddress.AreaID}
            onChange={(e) => {
    const ar = Areas.find(a => a.AreaID == e.target.value);
    setNewAddress({
      ...newAddress,
      AreaID: Number(e.target.value),    // ID
      AreaName: ar?.AreaName     // Text
    });
  }}
>
            <option value="">اختيار منطقة</option>
            {Areas.map((a) => (
              <option key={a.AreaID} value={a.AreaID}>
                {a.AreaName}
              </option>
            ))}
          </select>

          {/* رقم المبنى */}
          <label className="form-label mt-2">رقم المبنى</label>
          <input
            type="text"
            className="form-control"
            value={newAddress.BuildingNo}
            onChange={(e) =>
              setNewAddress({ ...newAddress, BuildingNo: e.target.value })
            }/>

          {/* الدور والشقة */}
          <div className="d-flex gap-2 mt-2">
            <input
              type="text"
              className="form-control"
              placeholder="الدور"
              value={newAddress.RowNo}
              onChange={(e) =>
                setNewAddress({ ...newAddress, RowNo: e.target.value })
              } />
            <input
              type="text"
              className="form-control"
              placeholder="الشقة"
              value={newAddress.FlatNo}
              onChange={(e) =>
                setNewAddress({ ...newAddress, FlatNo: e.target.value })
              }
            />
          </div>

          {/* الشارع */}
          <label className="form-label mt-2">الشارع</label>
          <input
            type="text"
            className="form-control"
            value={newAddress.Street}
            onChange={(e) =>
              setNewAddress({ ...newAddress, Street: e.target.value })
            }
          />

          {/* عنوان رئيسي */}
          <div className="form-check form-switch mt-3">
            <input
              type="checkbox"
              checked={newAddress.MainAddress}
              onChange={(e) =>
                setNewAddress({ ...newAddress, MainAddress: e.target.checked })
              }
              className="form-check-input"
            />
            <label className="form-check-label">العنوان الرئيسي</label>
          </div>

        </div>

        <div className="modal-footer">
          <button
            className="btn btn-secondary"
            onClick={() => setShowAddressModal(false)}
          >
            إلغاء
          </button>

          <button
            className="btn btn-primary"
            onClick={()=> savesAddress?saveAddress(newAddress):addAddress() }
          >
{savesAddress?"تعديل":"اضافة"}
          </button>
        </div>

      </div>
    </div>
  </div>
)}


    </>
  );
};

export default ContactForm;
