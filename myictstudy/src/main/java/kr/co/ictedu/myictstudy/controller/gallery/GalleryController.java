package kr.co.ictedu.myictstudy.controller.gallery;

import java.io.File;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import jakarta.servlet.http.HttpServletRequest;
import kr.co.ictedu.myictstudy.service.GalleryService;
import kr.co.ictedu.myictstudy.vo.GalleryImagesVO;
import kr.co.ictedu.myictstudy.vo.GalleryVO;
import kr.co.ictedu.myictstudy.vo.PageVO;
import kr.co.ictedu.myictstudy.vo.UpBoardVO;

@RestController
@RequestMapping("/gallery")
public class GalleryController {
	@Autowired
	private GalleryService galleryService;
	@Value("${spring.servlet.multipart.location}")
	private String uploadDir;
	@Autowired
	private PageVO pageVO;

	@PostMapping("/add")
	public ResponseEntity<?> addGallery(GalleryVO galleryVO, @RequestParam("images") MultipartFile[] images,
			HttpServletRequest request) {
		galleryVO.setReip(request.getRemoteAddr());
		List<GalleryImagesVO> imageList = new ArrayList<>();
		try {
			for (MultipartFile file : images) {
				if (!file.isEmpty()) {
					String originalFilename = file.getOriginalFilename();
					File f = new File(uploadDir, originalFilename);
					GalleryImagesVO imageVO = new GalleryImagesVO();
					imageVO.setImagename(originalFilename);
					imageList.add(imageVO);
				}

			}
			galleryVO.setGetimdlist(imageList);
			galleryService.transcationProcess(galleryVO, imageList);
			System.out.println("정상적인 처리");
			return ResponseEntity.ok("갤러리 등록 성공");

		} catch (Exception e) {
			System.out.println("오류가 났음");
			e.printStackTrace();
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("업로드 실패");
		}
	}
	
	//매개변수를 받아서 해당 번호에 데이터를 삭제 한다.
	@DeleteMapping("/delete")
	public ResponseEntity<?> deleteGallery(@RequestParam("num") int num) {

			galleryService.delete(num);
			return ResponseEntity.ok("갤러리 삭제 성공");
	}
	//get 방식으로 매개변수를 받아서 상세 페이지를 출력한다

	@GetMapping("/gdetail")
	public Map<String,Object> detailGallery(@RequestParam("num") int num) {
		return galleryService.detail(num);
		
	}
	
	@RequestMapping("/galleryList")
	public Map<String, Object> galleryList(@RequestParam Map<String, String> paramMap, HttpServletRequest request) {
		System.out.println("Method=>" + request.getMethod());
		
		String cPage = paramMap.get("c.Page");
		System.out.println("cPage:" + cPage);
		System.out.println("searchType"+paramMap.get("searchType"));
		System.out.println("searchValue"+paramMap.get("searchValue"));
		System.out.println("*******************");
		// 1.총 게시물 수 => PageVO에 해당 property에 setter호출해서 값을 저장 해둔다.
		int totalCnt = galleryService.totalCount(paramMap);
		
		pageVO.setTotalRecord(totalCnt);
		System.out.println("TotalCount" + pageVO.getTotalRecord());
		System.out.println("**********************************************");

		// 2. 총페이지 수 구하기 => totalCnt 총게시물수 / numPerPage; 한 페이지당 보여질 게시물 수
		
		int totalPage = (int) Math.ceil(totalCnt / (double) pageVO.getNumPerPage());
		pageVO.setTotalPage(totalPage);
		System.out.println("TotalPage" + pageVO.getTotalPage());
		System.out.println("**********************************************");

		// 3. 총 블록수 저장
		// 전체페이지 / pagePerBlock
		int TotalBlock = (int) Math.ceil(totalPage / (double) pageVO.getPagePerBlock());
		pageVO.setNowPage(TotalBlock);
		System.out.println("TotalBlock" + pageVO.getTotalBlock());
		System.out.println("**********************");
		// 4. 현재 페이지 설정
		if (cPage != null) {
			pageVO.setNowPage(Integer.parseInt(cPage));
		} else {
			pageVO.setNowPage(1);

		}
		System.out.println("cPage" + pageVO.getNowPage());
		System.out.println("************************************");
		// 5. 현재 페이지의 시작 게시물과 끝 게시물 번호를 계산 해서 pageVO에 저장한다.
				//시작페이지 공식 현재페이지값 - 1 * 페이지당보여줄수 + 1
		pageVO.setBeginPerPage((pageVO.getNowPage() - 1) * pageVO.getNumPerPage() + 1);
		pageVO.setEndPerPage(pageVO.getBeginPerPage() + pageVO.getNumPerPage() - 1);
		System.out.println("5.beginPerPage =" + pageVO.getEndPerPage());
		System.out.println("5.endPerPage =" + pageVO.getEndPerPage());
		System.out.println("****************************");
		//6. result Map
	    // json으로 메서드가 반환할 타입이고 그 데이터를 저장할 맵 ---------- 
		Map<String, Object> response = new HashMap<>();
		Map<String, String> map = new HashMap<>(paramMap);
		map.put("begin", String.valueOf(pageVO.getBeginPerPage()));
		map.put("end", String.valueOf(pageVO.getEndPerPage()));
		List<Map<String, Object>> list = galleryService.list(map);
		System.out.println("List size=>" + list.size());
		// 7. 페이지 블록을 구현
		int startPage = (int) ((pageVO.getNowPage() - 1) / pageVO.getPagePerBlock()) * pageVO.getPagePerBlock() + 1;
		int endPage = startPage + pageVO.getTotalPage() - 1;
		
		//블록 초기화 전체 페이지값보다 크다면 전체 페이지값을 마지막 블록페이지 값으로 저장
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
	
	
}
