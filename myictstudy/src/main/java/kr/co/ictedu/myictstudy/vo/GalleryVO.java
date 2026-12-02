package kr.co.ictedu.myictstudy.vo;

import java.util.List;

import org.apache.ibatis.type.Alias;

import lombok.Getter;
import lombok.Setter;

@Alias("gvo")
@Getter
@Setter
public class GalleryVO {
	private int num;
	private String title;
	private String contents;
	private String writer;
	private String reip;
	private int hit;
	private String gdate;
	private List<GalleryImagesVO> getimdlist;
}
/*
 * create table gallery( num number primary key, title varchar2(200), contents
 * clob, writer VARCHAR2(100), reip VARCHAR2(50), hit number default 0, gdate
 * date default sysdate ); create sequence gallery_seq start with 1 increment by
 * 1; create table galleryimages ( galleryid number, imagename VARCHAR2(255),
 * CONSTRAINT fk_galleryid foreign key (galleryid) references gallery(num) on
 * delete cascade );
 */
