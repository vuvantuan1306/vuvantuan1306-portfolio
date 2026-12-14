export const xProfile='https://x.com/vuvantuan1306'
const post=(id:string)=>xProfile+'/status/'+id
export const dco=post('2083574502101749853')
export const writing=[
 {topic:'AI',date:'12.12.2026',url:post('2131789463454146863'),title:['What it takes to run AI in real time','Điều gì giúp AI phản hồi theo thời gian thực?'],body:['Why GPUs matter long after a model finishes training, from inference to autonomous agents.','Vai trò của GPU sau khi huấn luyện mô hình, từ suy luận đến vận hành tác nhân AI.']},
 {topic:'DeFi',date:'11.12.2026',url:post('2131405987915726855'),title:['Can you exit at a fair price?','Bạn có thể bán ở mức giá hợp lý không?'],body:['A look at liquidity through the price a trader actually gets when buying or selling an onchain asset.','Nhìn vào thanh khoản qua mức giá thực tế khi mua hoặc bán tài sản trên chuỗi.']},
 {topic:'Testing',date:'11.12.2026',url:post('2131344616599482765'),title:['Three clues for a stuck transaction','Ba manh mối khi giao dịch bị treo'],body:['What I record on Elyon before sending a bug report to a developer.','Những thông tin mình ghi lại khi thử nghiệm Elyon trước khi gửi báo cáo lỗi cho lập trình viên.']}
]
type Project={name:string,group:string,weight:number,color:string,url?:string,note?:string[],proof?:string,role?:string}
export const projects:Project[]=[
 {name:'ARK',group:'AI',weight:1.48,color:'#ff455c',note:['I take part in community ceremonies and write about GPU infrastructure for AI inference.','Mình tham gia các buổi Ceremony của cộng đồng và viết về hạ tầng GPU phục vụ suy luận AI.'],proof:writing[0].url},
 {name:'ARC',group:'Infrastructure',weight:1.53,color:'#65dcdf',url:'https://www.arc.io/',note:['I built PianoPal with NFT certificates on Arc and write about liquidity and cross-chain payments.','Mình xây dựng PianoPal với chứng chỉ NFT trên Arc và viết về thanh khoản, thanh toán liên chuỗi.'],proof:'https://pianopal.xyz/'},
 {name:'Dlicom',group:'Social',weight:1.03,color:'#faab54',url:'https://dlicom.io/',role:'DCO',note:['I progressed from Dliever to Dcoded and earned the DCO role in the Dlicom community.','Mình đã đi từ Dliever đến Dcoded và đạt vai trò DCO trong cộng đồng Dlicom.'],proof:dco},
 {name:'Alphio',group:'DeFi',weight:1.04,color:'#93aaff',url:'https://alphio.ai/'},
 {name:'AllScale',group:'Payments',weight:1.13,color:'#ea76cb',url:'https://www.allscale.io/'},
 {name:'QMS',group:'Infrastructure',weight:.92,color:'#87e6ad',url:'https://docs.qms.finance/'},
 {name:'Berachain',group:'Infrastructure',weight:1.23,color:'#ff7862',url:'https://www.berachain.com/'},
 {name:'Deca',group:'AI',weight:1.16,color:'#ac96ff',url:'https://app.decalabs.ai/',note:['I reported bugs with screen recordings and shared feedback on the payment flow.','Mình báo lỗi kèm video tái hiện và góp ý về quy trình thanh toán.']},
 {name:'Bullgem',group:'Gaming',weight:1.06,color:'#7bcfff',url:'https://bullshot.io/'},
 {name:'Actum',group:'Identity',weight:1.03,color:'#62dfbd',url:'https://actumsystem.com/'},
 {name:'Monad',group:'Infrastructure',weight:.81,color:'#dd91ff',url:'https://www.monad.xyz/'},
 {name:'DogeOS',group:'Infrastructure',weight:.86,color:'#ff9261',url:'https://quest.dogeos.com/'},
 {name:'Elyon Chain',group:'Infrastructure',weight:1.02,color:'#ffee87',url:'https://airdrop.elyon.network/',note:['I document the chain ID, transaction hash and screen state when a transaction stalls.','Khi giao dịch bị treo, mình ghi lại mã mạng, mã giao dịch nếu có và trạng thái giao diện.'],proof:writing[2].url},
 {name:'Optimum',group:'Infrastructure',weight:.94,color:'#ff5265',url:'http://www.getoptimum.xyz'},
 {name:'Concrete',group:'DeFi',weight:.96,color:'#96aaff',url:'https://concrete.xyz/'},
 {name:'Rayls',group:'Infrastructure',weight:.78,color:'#49ceee',url:'https://www.rayls.com/'},
 {name:'OptimAi Network',group:'AI',weight:1.1,color:'#a38bff',url:'https://docs.optimai.network/docs/intro/'},
 {name:'IOPn Network',group:'AI',weight:1.04,color:'#58e7be',url:'https://iopn.io/'},
 {name:'RocX',group:'DeFi',weight:1.05,color:'#bc8aff',url:'https://rocx-testnet.com/app/campaign',note:['I test deposits, swaps and the reputation system on the testnet.','Mình thử nghiệm tính năng nạp tài sản, hoán đổi và hệ thống điểm uy tín trên testnet.']}
]
export const groups:Record<string,string>={All:'Tất cả',AI:'AI',Infrastructure:'Hạ tầng',DeFi:'DeFi',Payments:'Thanh toán',Identity:'Danh tính',Social:'Xã hội',Gaming:'Trò chơi'}
