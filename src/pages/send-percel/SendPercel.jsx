import { useForm } from "react-hook-form";
import { useLoaderData } from "react-router";


const SendPercel = () => {
   

    const {register,handleSubmit, watch, formState:{errors}} = useForm();
     const warehouseCenter = useLoaderData();
     const senderRegion = watch('senderRegion');
     const receiverRegion = watch('receiverRegion');
     const regionDuplicate = warehouseCenter.map(c => c.region)
     const regions = [...new Set(regionDuplicate)]
     console.log(regions);

     const districtByRegion = (region) =>{
        const regionDistricts = warehouseCenter.filter(c => c.region === region)
        const district =  regionDistricts.map(d => d.district)
        return district;

     }


    const handleSubmitPercel =(data)=>{
        console.log(data);
         const percelWeight = parseFloat(data.percelWeight);
        const isDocument = data.percelType === 'document';
        const issameDistrict = data.senderDistrict === data.receiverDistrict;
       
        console.log(issameDistrict);

        let cost = 0;
        if(isDocument){
            cost = issameDistrict ? 60 : 80;
            

        }
        else{
            if(percelWeight < 3)
            {
                cost = issameDistrict ? 110 : 150;
            }
            else{
                const minCharge = issameDistrict ? 110 :150;
                const extraWeight = percelWeight -3;
                const extraCharge = issameDistrict ? extraWeight * 40 : extraWeight*40 + 40;

                cost = minCharge + extraCharge;
            }
                
            }
            console.log('cost',cost);


    }
    return (
        <div className="mb-20 mt-20 ">
            <h1 className="text-5xl font-bold">Send a Percel</h1>
            <p>Enter Your Percel</p>
            <form  onSubmit={handleSubmit(handleSubmitPercel)}>
                {/* Document */}
                <div className="text-black">
                     <label className="label mr-4">
                        <input type="radio" {...register('percelType')} value="document" className="radio" defaultChecked />Document
                     </label>
                     <label className="label">
                        <input type="radio" {...register('percelType')}  value="non-document" className="radio"  />Non-Document
                     </label>
                    

                </div>
                {/* percel info:name,weight */}
                <div className="flex grid grid-cols-1 md:grid-cols-2 gap-12 ">
                      <fieldset className="fieldset">
            <label className="label">Percel Name</label>
            <input type="text" {...register('percelName')} className="input w-full" placeholder="Percel Name" />
            
            </fieldset>
             <fieldset className="fieldset">
            <label className="label">Percel Weight</label>
            <input type="number" {...register('percelWeight')} className="input w-full" placeholder="Percel Weight" />
            
            </fieldset>

                </div>
                {/* two col */}
                <div className="flex grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* sender info */}
                    <div>
                        
                <fieldset className="fieldset">
                    <h4 className="font-bold text-4xl text-black">Sender Details</h4>
            <label className="label">Sender Email</label>
            <input type="email" className="input w-full" {...register('senderName')} placeholder="Sender Email" />

            <label className="label">Sender Address</label>
            <input type="text" className="input  w-full" {...register('senderAddress')}  placeholder="Sender Address" />

            <label className="label">Sender Phone No</label>
            <input type="number" className="input  w-full" {...register('senderPhoneNo')}  placeholder="Sender your Phone No" />

              {/* region */}
             <fieldset className="fieldset">
            <legend className="fieldset-legend ">Regions</legend>
            <select defaultValue="Pick a region" {...register('senderRegion')} className="select">
                <option disabled={true} >Pick a Region</option>
                {
                    regions.map((r, i) => 
                         <option key={i} value={r} className="w-full" >{r}</option>
                    )
                }
                
                
            </select>
            <span className="label">Optional</span>
            </fieldset>

            {/* Sender District */}
            <fieldset className="fieldset">
            <legend className="fieldset-legend ">District</legend>
            <select defaultValue="Pick a district" {...register('senderDistrict')} className="select">
                <option disabled={true} >Pick a District</option>
                {
                    districtByRegion(senderRegion).map((r, i) => 
                         <option key={i} value={r} className="w-full" >{r}</option>
                    )
                }
                
                
            </select>
            
            </fieldset>

             <label className="label">Pickup Instruction</label>
            <input type="text" className="input  w-full" {...register('senderInstruction')}  placeholder="Sender your Instruction" />            
            </fieldset>

                    </div>
                    {/* reciver info */}
                    <div>
                         <fieldset className="fieldset">
                    <h4 className="font-bold text-4xl text-black">Receiver Details</h4>
                    {/* email */}
            <label className="label">Receiver  Email</label>
            <input type="email" className="input w-full" {...register('receiver Name')} placeholder="Receiver Email" />
            {/* address */}
            <label className="label">Receiver  Address</label>
            <input type="text" className="input  w-full" {...register('receiver Address')}  placeholder="Receiver Address" />
            {/* phone no */}
            <label className="label">Receiver  Phone No</label>
            <input type="number" className="input  w-full" {...register('receiver PhoneNo')}  placeholder="Receiver your Phone No" />
        
           

             {/* Recevier region */}
             <fieldset className="fieldset">
            <legend className="fieldset-legend ">Regions</legend>
            <select defaultValue="Pick a region" {...register('receiverRegion')} className="select">
                <option disabled={true} >Pick a Region</option>
                {
                    regions.map((r, i) => 
                         <option key={i} value={r} className="w-full" >{r}</option>
                    )
                }
                
                
            </select>
            <span className="label">Optional</span>
            </fieldset>

            {/* Sender District */}
            <fieldset className="fieldset">
            <legend className="fieldset-legend ">District</legend>
            <select defaultValue="Pick a district" {...register('receiverDistrict')} className="select">
                <option disabled={true} >Pick a District</option>
                {
                    districtByRegion(receiverRegion).map((r, i) => 
                         <option key={i} value={r} className="w-full" >{r}</option>
                    )
                }
                
                
            </select>
            
            </fieldset>

          
             <label className="label">Pickup Instruction</label>
             {/* instruction */}
            <input type="text" className="input  w-full" {...register('receiver Instruction')}  placeholder="Receiver  your Instruction" />            
            </fieldset>

                    </div>

                </div>
                <input type="submit" className="btn btn-primary" value="Send Percel"/>

            </form>
            
        </div>
    );
};

export default SendPercel;