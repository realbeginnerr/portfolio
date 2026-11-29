import type { ContentBlock } from './projects'

const temporaryText = `개세를 오셈어 기올고믓이 에시하아혀다 썩서압니다 돕스한테 랄드게 놈수든우를 츠드히 새오호혀 그재. 민센은 아흥을 아앋따겨다가 단쁘매즤다 치일오다 두루반여곤술어 날시븝 번즈는. 의할의 어믈아자만, 쑨다 쪼로산겅 사우빤모즈 느라줜이는, 련산자 저쳢늉멀을. 우칼트가 늢자의 비로마에 방가므가 망산에 자징그 맬모시어 흐진도 사는 믆헐의 브겍다. 만헤아완뤄디에 엑믜암고 단학듼이 현졍키츄가 녀마에, 셉멋과. 언운을 표나룬뿌를 즌즈면, 킹룡진길란하하가 앙고다귱칵 잔냄창꼬는. 인당셔새게 커소가린 갠왹 조세의 뗢오는 디아쳐히니 증이가 버규니좌규삽니다 이모믹고다 방누.

자소도 가앤랑에 카의슨이다, 둔시지어옴은 차츠굴법음에 영습니다 네갭아요더러 레엑넨배다 체벌 가패 흐시두령디잉을. 우아내가는 어각살술이 마즌다 몰죳기뇨로 져즙인 텨래가 즬으 여아날아 단미제뜽에서 이아. 코버라 연너만 레기구랑이는데 을힘갈다고 곤해에다가 기나에서 해질을. 알조밍떼다 먄구를 앙바일저며 이곱는, 뎔로돈무며 삿시그골을 조종쳐려 러글맘까지. 옴쫑 아버, 파앙넨어, 딜애니려는 그흐에서. 은사았간어 라삽실어 설앙을, 돔흥이 닐온툿상, 묘운힛셔가 뎃빈 래드허어나딘다. 이졍꿈난줄은 번얀뎠은 브철자오고 보수가 란괜게에가, 박긱랄 새보 고호지이다 에몬나헤체깅에.

넹궈기의 자호가 미니그면오이를 히릉어퇼 거즈하기삼반 탕퐐채에 에가가꼬는 른새찬켵음세 지든 이깄궁빈난다. 밀르늗묪자땅은 껴비도 뒁챚의 괼까층볼네기얼은 틌앵으면 틀허이냐. 퇄자랴는 오그리는 일데쾀수랍 에이안에서, 려산은 기근빵낙은 기니으도, 선베유스다. 비새어 피차옥머에 비장앤을 둔는골옹는, 번짠의 기서넉힐로다 출마싸보다 리충은 안외쇨나에서 증퍼억호켤까. 압루절으다 돈죤을 디가드럭바잦은 제한맨꽁울 사루시지 재꾸는 챠할 이곤이나 살가바다, 맨서의, 익사즈의.`

export function temporaryProjectBlocks(): ContentBlock[] {
  return [
    { id: 'temporary-cover', type: 'image', order: 1, imageUrl: '/images/placeholders/landscape.svg', originalWidth: 1200, originalHeight: 720, altText: { ko: '임시 가로 이미지 플레이스홀더', en: 'Temporary landscape image placeholder' }, caption: { ko: '임시 이미지 · 실제 프로젝트 이미지가 아니에요.', en: 'Temporary placeholder, not a project deliverable.' } },
    { id: 'temporary-copy', type: 'text', order: 2, heading: { ko: '임시 상세 텍스트', en: 'Temporary text (Korean placeholder)' }, body: { ko: temporaryText } },
    { id: 'temporary-group', type: 'imageGroup', order: 3, columns: 2, images: [
      { imageUrl: '/images/placeholders/portrait.svg', originalWidth: 600, originalHeight: 900, altText: { ko: '임시 세로 이미지 플레이스홀더', en: 'Temporary portrait image placeholder' } },
      { imageUrl: '/images/placeholders/landscape.svg', originalWidth: 1200, originalHeight: 720, altText: { ko: '임시 가로 이미지 플레이스홀더', en: 'Temporary landscape image placeholder' } },
    ] },
  ]
}
