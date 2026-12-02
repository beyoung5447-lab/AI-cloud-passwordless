package kr.co.ictedu.myictstudy.controller.upboard;

import java.io.File;
import java.io.IOException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import jakarta.servlet.http.HttpServletRequest;
import kr.co.ictedu.myictstudy.service.UpBoardCommService;
import kr.co.ictedu.myictstudy.service.UpBoardService;
import kr.co.ictedu.myictstudy.vo.PageVO;
import kr.co.ictedu.myictstudy.vo.UpBoardCommVO;
import kr.co.ictedu.myictstudy.vo.UpBoardVO;

@RestController
@RequestMapping("/upboard")
public class UpBoardController {

	public UpBoardController() {

	}// http://192.168.0.53:9001/myictstudy/upboard/getPath

	@Autowired
	private UpBoardService upBoardService;
	@Autowired
	private PageVO pageVO;
	@Autowired
	UpBoardCommService upBoardCommService;

	@Value("${spring.servlet.multipart.location:}")
	private String filePath;

	@GetMapping("/getPath")
	public String getPathTest() {
		System.out.println("Path:" + filePath);
		return filePath;
	}

	@PostMapping("/upboardAdd")
	// http://192.168.0.53:9001/myictstudy/upboard/upboardAdd
	public ResponseEntity<?> upboardAdd(UpBoardVO vo, HttpServletRequest request) {
		if (!request.getRemoteAddr().equals("192.168.0.53")) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("업로드 금지");

		}
		vo.setReip(request.getRemoteAddr());
		System.out.println("writer:" + vo.getWriter());
		System.out.println("title:" + vo.getTitle());
		System.out.println("content:" + vo.getContent());
		System.out.println("Reip" + request.getRemoteAddr());
		System.out.println("mfile" + vo.getMfile().getOriginalFilename());
		System.out.println("======================");
		MultipartFile mf = vo.getMfile();
		String oniFn = mf.getOriginalFilename();
		System.out.println("파일 이름" + oniFn);
		StringBuilder path = new StringBuilder();
		path.append(filePath).append("\\");
		path.append(oniFn);
		System.out.println("FullPath" + path);
		File f = new File(path.toString());
		try {
			mf.transferTo(f);
			vo.setImgn(oniFn);
			upBoardService.add(vo);
			return ResponseEntity.ok().body("업로드 성공!");
		} catch (IllegalStateException | IOException e) {
			e.printStackTrace();
		}
		return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("업로드 실패");
	}

	// @GetMapping("/uplist")
	// public List<UpBoardVO> upBoardList(){
	// Map<String,String> map=new HashMap<>();
	// map.put("begin", String.valueOf(0));
	// map.put("begin", String.valueOf(10));
	// return upBoardService.list(map);
	// }
	@RequestMapping("/upList")
	public Map<String, Object> upBoardList(@RequestParam Map<String, String> paramMap, HttpServletRequest request) {
		System.out.println("Method=>" + request.getMethod());
		String cPage = paramMap.get("c.Page");
		System.out.println("cPage:" + cPage);
		System.out.println("searchType"+paramMap.get("searchType"));
		System.out.println("searchValue"+paramMap.get("searchValue"));
		System.out.println("*******************");
		int totalCnt = upBoardService.totalCount(paramMap);
		
		pageVO.setTotalRecord(totalCnt);
		System.out.println("TotalCount" + pageVO.getTotalRecord());
		System.out.println("**********************************************");
		int totalPage = (int) Math.ceil(totalCnt / (double) pageVO.getNumPerPage());
		pageVO.setTotalPage(totalPage);
		System.out.println("TotalPage" + pageVO.getTotalPage());
		System.out.println("**********************************************");
		int TotalBlock = (int) Math.ceil(totalPage / (double) pageVO.getPagePerBlock());
		pageVO.setNowPage(TotalBlock);
		System.out.println("TotalBlock" + pageVO.getTotalBlock());
		System.out.println("**********************");
		if (cPage != null) {
			pageVO.setNowPage(Integer.parseInt(cPage));
		} else {
			pageVO.setNowPage(1);

		}
		System.out.println("cPage" + pageVO.getNowPage());
		System.out.println("************************************");
		pageVO.setBeginPerPage((pageVO.getNowPage() - 1) * pageVO.getNumPerPage() + 1);
		pageVO.setEndPerPage(pageVO.getBeginPerPage() + pageVO.getNumPerPage() - 1);
		System.out.println("5.beginPerPage =" + pageVO.getEndPerPage());
		System.out.println("5.endPerPage =" + pageVO.getEndPerPage());
		System.out.println("****************************");
		Map<String, Object> response = new HashMap<>();
		Map<String, String> map = new HashMap<>(paramMap);
		map.put("begin", String.valueOf(pageVO.getBeginPerPage()));
		map.put("end", String.valueOf(pageVO.getEndPerPage()));
		List<UpBoardVO> list = upBoardService.list(map);
		System.out.println("List size=>" + list.size());
		int startPage = (int) ((pageVO.getNowPage() - 1) / pageVO.getPagePerBlock()) * pageVO.getPagePerBlock() + 1;
		int endPage = startPage + pageVO.getTotalPage() - 1;

		if (endPage > pageVO.getTotalPage()) {
			endPage = pageVO.getTotalPage();

		}
		System.out.println("7.startPage" + startPage);
		System.out.println("7.endPage" + endPage);
		response.put("data",list);
		response.put("totalItems", pageVO.getTotalRecord());
		response.put("totalPages", pageVO.getTotalPage());
		response.put("currentPage", pageVO.getNowPage());
		response.put("startPage", startPage);
		response.put("endPage", endPage);

		return response;
	}

	@GetMapping("/updetail")
	public UpBoardVO detail(@RequestParam("num") int num) {
		return upBoardService.detail(num);
	}

	@PostMapping("/upcommAdd")
	public ResponseEntity<?> upBoardComm(@RequestBody UpBoardCommVO vo, HttpServletRequest request) {
		vo.setReip(request.getRemoteAddr());
		System.out.println("vo:" + vo.getUcode());
		System.out.println("vo:" + vo.getUwriter());
		System.out.println("vo:" + vo.getUcontent());
		System.out.println("vo:" + vo.getReip());

		upBoardCommService.addComment(vo);
		return ResponseEntity.ok().body(1);
	}

	@GetMapping("/upcommList")
	public List<UpBoardCommVO> listBoardComm(@RequestParam("num") int num) {
		return upBoardCommService.listComment(num);
	}

}
