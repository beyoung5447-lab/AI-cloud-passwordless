package kr.co.ictedu.myictstudy.dao;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;

import kr.co.ictedu.myictstudy.vo.UpBoardCommVO;
//kr.co.ictedu.myictstudy.dao.UpboardCommDao
@Mapper
public interface UpboardCommDao {
	void addComment(UpBoardCommVO comment);
	List<UpBoardCommVO> listComment(int num);

}
