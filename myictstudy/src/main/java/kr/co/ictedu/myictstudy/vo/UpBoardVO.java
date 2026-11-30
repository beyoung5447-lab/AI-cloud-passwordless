package kr.co.ictedu.myictstudy.vo;

import org.apache.ibatis.type.Alias;
import org.springframework.web.multipart.MultipartFile;

import lombok.Getter;
import lombok.Setter;
@Alias("upvo")
@Getter
@Setter

public class UpBoardVO {
	private int num;
	private String title;
	private String writer;
	private String content;
	private String reip;
	private String bdate;
	private String imgn;
	private MultipartFile mfile;
	private int hit;
	private int cnt;
}
