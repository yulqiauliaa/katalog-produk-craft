import React from 'react';
import { StudentInfo } from '../types/product';

interface FooterProps {
  student: StudentInfo;
  totalProducts: number;
}

export const Footer: React.FC<FooterProps> = ({ student, totalProducts }) => {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__identity">
          <p className="footer__title">
            {student.catalogTitle} &bull; {totalProducts} Produk Terdaftar
          </p>
          <p className="footer__student">
            Disusun oleh <strong>{student.name}</strong> (NIM: {student.nim}) —{' '}
            {student.program}, {student.university}
          </p>
        </div>
        <div className="footer__meta">
          <p className="footer__assignment">{student.assignmentNote}</p>
        </div>
      </div>
    </footer>
  );
};
