// 화면이 생기기 전 자리 표시. 각 장의 화면을 만들면 그 페이지로 바꾸고, 다 바뀌면 이 파일을 지운다
export default function Placeholder({ title }: { title: string }) {
    return <h2>{title}</h2>
}