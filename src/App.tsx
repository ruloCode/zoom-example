import "./App.css";
import { ZoomMtg } from "@zoom/meetingsdk";

ZoomMtg.preLoadWasm();
ZoomMtg.prepareWebSDK();

function App() {





   const signature= "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzZGtLZXkiOiJUeWlvR0xGUFFDY2xjQlRhZjlUaFEiLCJhcHBLZXkiOiJUeWlvR0xGUFFDY2xjQlRhZjlUaFEiLCJtbiI6Ijk3NTI3OTMxNzc0Iiwicm9sZSI6MSwiaWF0IjoxNzYxOTI1NTE0LCJleHAiOjE3NjE5MzI3MTQsInRva2VuRXhwIjoxNzYxOTMyNzE0LCJ2aWRlb193ZWJydGNfbW9kZSI6MX0.yJxvUnekVQLUz0EHU_Ky7xJ00gJaX8e2zP3wNq5Ugd0"
    const meetingNumber= "97527931774"
    const passWord= "1234"
    const userName= "Carlos 47 Rojas"
    const userEmail= "zoom@teker.co"
    const zakToken= "eyJ0eXAiOiJKV1QiLCJzdiI6IjAwMDAwMiIsInptX3NrbSI6InptX28ybSIsImFsZyI6IkhTMjU2In0.eyJpc3MiOiJ3ZWIiLCJjbHQiOjAsIm1udW0iOiI5NzUyNzkzMTc3NCIsImF1ZCI6ImNsaWVudHNtIiwidWlkIjoiQmdRbzdhclNTcFNKdXNNREtJRl9tZyIsInppZCI6ImQwYzVmYTRlMWQ2MzRjMDJhNDdmZDQyNmRhOTBhMDg4Iiwic2siOiIwIiwic3R5IjoxMDAsIndjZCI6ImF3MSIsImV4cCI6MTc2MTkyNzU0NCwiaWF0IjoxNzYxOTIwMzQ0LCJhaWQiOiJpRGk3NGdjT1FkYWgtaVd6Ykota2F3IiwiY2lkIjoiIn0.mlHYaziYTKT_fJjB_UdnaIolGdWGyr_BImlr_RRO2_E"

  // const authEndpoint = ""; // http://localhost:4000
  // const meetingNumber = "";
  // const passWord = "";
  // const role = 0;
  // const userName = "React";
  // const userEmail = "";
  const registrantToken = "";
  // const zakToken = "";
  const leaveUrl = "http://localhost:5173";

  const getSignature = async () => {
    try {
      // const req = await fetch(authEndpoint, {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({
      //     meetingNumber: meetingNumber,
      //     role: role,
      //     videoWebRtcMode: 1,
      //   }),
      // });
      // const res = await req.json();
      // const signature = res.signature as string;
      startMeeting(signature);
    } catch (e) {
      console.log(e);
    }
  };

  function startMeeting(signature: string) {
    document.getElementById("zmmtg-root")!.style.display = "block";

    ZoomMtg.init({
      leaveUrl: leaveUrl,
      patchJsMedia: true,
      leaveOnPageUnload: true,
      success: (success: unknown) => {
        console.log(success);
        // can this be async?
        ZoomMtg.join({
          signature: signature,
          meetingNumber: meetingNumber,
          passWord: passWord,
          userName: userName,
          userEmail: userEmail,
          tk: registrantToken,
          zak: zakToken,
          success: (success: unknown) => {
            console.log(success);
          },
          error: (error: unknown) => {
            console.log(error);
          },
        });
      },
      error: (error: unknown) => {
        console.log(error);
      },
    });
  }

  return (
    <div className="App">
      <main>
        <h1>Zoom Meeting SDK Sample React</h1>
        <button onClick={getSignature}>Join Meeting</button>
      </main>
    </div>
  );
}

export default App;
