package kr.co.ictedu.myictstudy.vo;

import org.apache.ibatis.type.Alias;

import lombok.Getter;
import lombok.Setter;
@Alias("upbcomm")
@Getter
@Setter
public class UpBoardCommVO {
	private int num;
	private int ucode;
	private String uwriter;
	private String ucontent;
	private String reip;
	private String uregdate;
}
