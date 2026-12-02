package kr.co.ictedu.myictstudy.service;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import kr.co.ictedu.myictstudy.dao.UpBoardDao;
import kr.co.ictedu.myictstudy.vo.UpBoardVO;

@Service
public class UpBoardService {
    // DI
    @Autowired
    private UpBoardDao UpBoardDao;

    public void add(UpBoardVO vo) {
        UpBoardDao.add(vo);
    }
// List<UpBoardVO> list(Map<String, String> map);
    public List<UpBoardVO> list(Map<String, String> map) {
        return UpBoardDao.list(map);
    }

    void hit(int num) {
        UpBoardDao.hit(num);
    }

    public UpBoardVO detail(int num) {
        hit(num);
        return UpBoardDao.detail(num);
    }

    public int totalCount(Map<String, String> map) {
        return UpBoardDao.totalCount(map);
    }
}