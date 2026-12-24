import React from 'react'
import {useDropzone} from 'react-dropzone'
import {UploadCloud} from 'lucide-react'
export default function Files(){const {getRootProps,getInputProps,isDragActive,acceptedFiles,fileRejections}=useDropzone({maxSize:20971520,maxFiles:5});return <div className="card demo"><div {...getRootProps({className:'drop',role:'button','aria-label':'选择文件'})}><input {...getInputProps()}/><UploadCloud size={40}/><h2>{isDragActive?'松开以添加文件':'拖放文件到这里'}</h2><p>每次最多 5 个文件，单个不超过 20 MB</p><span className="btn">选择文件</span></div>
 {acceptedFiles.map((f,i)=><p key={i}>{f.name} · {Math.ceil(f.size/1024)} KB</p>)}{fileRejections.map(({file,errors},i)=><p key={i} role="alert">{file.name} · {errors[0]?.code==='too-many-files'?'最多 5 个文件':'超过大小限制'}</p>)}</div>}