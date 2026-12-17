interface titleProps{
    title:string;
    desciption?:string;
    titleColor?:string;
    descriptionColor?:string;
    align?:React.CSSProperties['textAlign'];
}

export default function Title({title,desciption,titleColor,descriptionColor,align}:titleProps){
    const finalAling = align ? align : "center"
    return(
        <div>
            <h2 style={{color:titleColor?titleColor : "#063B34",textAlign:finalAling}} className="font-bold text-[30px]">
                {title}
                </h2>
            {
                desciption&&(
                    <p style={{color:descriptionColor? descriptionColor : "#4B565",textAlign:finalAling}} className="">{desciption}</p>
                )
            }
        </div>
    )
}