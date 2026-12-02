package kr.co.ictedu.myictstudy.dao;

import java.util.List;
import java.util.Map;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;

import kr.co.ictedu.myictstudy.vo.GalleryImagesVO;
import kr.co.ictedu.myictstudy.vo.GalleryVO;
import kr.co.ictedu.myictstudy.vo.UpBoardVO;

@Mapper // "https://mybatis.org/dtd/mybatis-3-mapper.dtd">

//kr.co.ictedu.myictstudy.dao.GalleryDao
public interface GalleryDao {
	void add(GalleryVO gvo);

	void addImg(List<GalleryImagesVO> gvo);

	List<Map<String, Object>> list(Map<String, String> map);

	int totalCount(Map<String, String> map);
	/*SELECT g.num,g.title,g.writer,TO_CHAR(g.CONTENTS)AS CONTENTS,
g.hit,g.reip,g.gdate,gc.galleryid,
gc.imagename FROM
GALLERY G, GALLERYIMAGES gc
WHERE g.num=+gc.galleryid AND g.num=10;
	 * */

	//GalleryVO detail(int num);
	@Select("SELECT g.num,g.title,g.writer,TO_CHAR(g.CONTENTS)AS CONTENTS,\r\n"
			+ "g.hit,g.reip,g.gdate,gc.galleryid,\r\n"
			+ "gc.imagename FROM\r\n"
			+ "GALLERY G, GALLERYIMAGES gc\r\n"
			+ "WHERE g.num=+gc.galleryid AND g.num=#{num}")
	  List<Map<String,Object>> detail(int num);
	void delete(int num);


}
